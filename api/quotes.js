/* Velora live prices (Vercel serverless function)
   GET /api/quotes                 -> latest price, previous close, day and 52-week range, and 5m bars for today
   GET /api/quotes?s=NVDA&tf=1Y    -> price history for one symbol (tf: 5D, 1M, 6M, 1Y)
   Source: public market data, cached at the edge for 30 seconds. */
const SYMS = ['NVDA', 'TSLA', 'AAPL', 'MSFT', 'AMZN', 'META', 'GOOGL', 'SPY', 'QQQ', 'AMD', 'PLTR', 'NFLX', 'COIN', 'HOOD', 'MSTR', 'GME'];
const HIST = { '5D': ['5d', '15m'], '1M': ['1mo', '60m'], '6M': ['6mo', '1d'], '1Y': ['1y', '1d'] };

async function chart(sym, range, interval) {
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(sym)}?range=${range}&interval=${interval}&includePrePost=false`;
  const r = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (compatible; VeloraQuotes/1.0)' } });
  if (!r.ok) throw new Error('upstream ' + r.status);
  const res = (await r.json())?.chart?.result?.[0];
  if (!res) throw new Error('no data');
  const q = res.indicators?.quote?.[0] || {}, bars = [];
  (res.timestamp || []).forEach((t, i) => {
    if (q.close?.[i] == null || q.open?.[i] == null) return;
    bars.push([t * 1000, q.open[i], q.high[i], q.low[i], q.close[i], q.volume?.[i] || 0]);
  });
  return { meta: res.meta || {}, bars };
}

module.exports = async (req, res) => {
  const url = new URL(req.url, 'http://x');
  const s = (url.searchParams.get('s') || '').toUpperCase(), tf = url.searchParams.get('tf') || '';
  try {
    if (s) {
      if (!SYMS.includes(s) || !HIST[tf]) return res.status(400).json({ error: 'unknown symbol or timeframe' });
      const { bars } = await chart(s, ...HIST[tf]);
      res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=600');
      return res.status(200).json({ s, tf, bars });
    }
    const out = await Promise.all(SYMS.map(async sym => {
      try {
        const { meta: m, bars } = await chart(sym, '1d', '5m');
        if (!(m.regularMarketPrice > 0)) return null;
        return { s: sym, price: m.regularMarketPrice, prev: m.chartPreviousClose ?? m.previousClose, dayHi: m.regularMarketDayHigh, dayLo: m.regularMarketDayLow, hi52: m.fiftyTwoWeekHigh, lo52: m.fiftyTwoWeekLow, time: (m.regularMarketTime || 0) * 1000, bars };
      } catch { return null; }
    }));
    const quotes = out.filter(Boolean);
    if (!quotes.length) throw new Error('no quotes');
    res.setHeader('Cache-Control', 's-maxage=30, stale-while-revalidate=60');
    return res.status(200).json({ at: Date.now(), quotes });
  } catch (e) {
    res.setHeader('Cache-Control', 'no-store');
    return res.status(502).json({ error: 'price source unavailable' });
  }
};
