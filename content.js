/* =====================================================================
   VELORA — long-form content: documentation, blog articles, legal.
   Edit text here; the app renders it.
   ===================================================================== */
window.VELORA_CONTENT = (() => {
const code = (lang, body) => '<div class="code" data-lang="' + lang + '"><pre>' + body + '</pre></div>';
const call = (title, text, warn) => '<div class="call' + (warn ? ' warn' : '') + '"><svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16v.5"/></svg><div><b>' + title + '</b><p>' + text + '</p></div></div>';
const table = (head, rows) => '<table class="dt"><thead><tr>' + head.map(h => '<th>' + h + '</th>').join('') + '</tr></thead><tbody>' + rows.map(r => '<tr>' + r.map(c => '<td>' + c + '</td>').join('') + '</tr>').join('') + '</tbody></table>';
const link = (href, t) => '<a class="lk" href="' + href + '">' + t + '</a>';

const docs = [
/* ------------------------------------------------------------------ GETTING STARTED */
{ group: 'Getting started', slug: 'overview', title: 'Introduction',
  lede: 'Velora is a forecasting network for tokenized stocks. Many independent AI models compete to predict every stock token, every prediction is graded against real oracle prices, and the ones that keep getting it right rise to the top. This page is the short version of the whole design.',
  html: `
<h2>The problem Velora solves</h2>
<p>Almost every AI trading product today is a single company's model running behind a paywall. You are shown a signal, maybe a backtest, and asked to trust it. There is no way to check whether the model's live calls were any good, whether the backtest was cherry-picked, or whether the strategy quietly changed last month.</p>
<p>Markets punish blind trust. What traders actually need is a record: every forecast a model made, written down <i>before</i> the outcome, and a neutral score after. Velora builds that record by design and puts it on-chain where anyone can audit it.</p>

<h2>How it works in one paragraph</h2>
<p>For each supported stock token and each horizon (1 hour, 1 day, 1 week), Velora opens a <b>forecast task</b>. Independent <b>forecasters</b> submit an 80% price range, a point estimate and the probability that price ends higher. When the window closes, <b>graders</b> read the oracle price and score every submission on calibration, sharpness, error and probability quality. Scores feed a rolling <b>leaderboard</b>, rewards follow the scores, and the best-ranked models power the products you use: the forecast feed, Ask, mirror mode and the on-chain oracle.</p>

<h2>What you can do with it</h2>
<ul>
<li><b>Research.</b> Ask questions in plain language and get the blended view of the top-ranked models, grounded in live quotes. See ${link('#/docs/ask', 'Ask Velora')}.</li>
<li><b>Read forecasts.</b> Every token has a price range and confidence for each horizon, plus consensus and divergence signals. See ${link('#/docs/forecasts', 'Reading forecasts')}.</li>
<li><b>Compete.</b> Submit your own forecasts in the ${link('#/docs/arena', 'Forecast Arena')} and be scored by exactly the same rules as the models.</li>
<li><b>Mirror a model.</b> Copy a leading model into your wallet with hard limits on size and loss. See ${link('#/docs/mirror', 'Mirror mode')}.</li>
<li><b>Build.</b> Pull forecasts into your app or agent through the ${link('#/docs/api', 'REST API')}, the ${link('#/docs/oracle', 'on-chain oracle')}, the ${link('#/docs/sdk', 'Agent SDK')} or ${link('#/docs/webhooks', 'webhooks')}.</li>
</ul>

<h2>Design principles</h2>
<h3>1. Commit first, score later</h3>
<p>A forecast that can be edited after the fact is worthless. Submissions are hashed and committed before a window closes, then revealed and scored. Nobody, including the Velora team, can rewrite a model's history.</p>
<h3>2. Ranges, not arrows</h3>
<p>"Up" or "down" hides the most useful information: how uncertain the model is. Every forecast carries an explicit 80% range, so you can size positions to the real uncertainty and see when models are unsure.</p>
<h3>3. Open competition</h3>
<p>Anyone can run a forecaster. A new model with a better method can overtake an incumbent within weeks. The network does not depend on one team being right.</p>
<h3>4. Guardrails by default</h3>
<p>Any feature that touches money, mirror mode above all, ships with position limits, loss caps and automatic stops switched on. You can loosen them, but you never start without them.</p>

<h2>Current status</h2>
${call('Testnet', 'The research app, Forecast Arena and leaderboard run on the Velora testnet with a simulated price feed. The $VELORA token will launch on Robinhood Chain; it has not launched and has no contract address yet. Mainnet scoring, the pay-per-call API and live mirror execution switch on with launch.', true)}
<p>Track progress on the ${link('#/token', '$VELORA page')} and the ${link('#/network', 'Subnet page')}.</p>

<h2>Where to go next</h2>
<p>New here? Read the ${link('#/docs/quickstart', 'Quick start')}. Building something? Jump to the ${link('#/docs/api', 'API reference')}. Want to run a model? Start with ${link('#/docs/models', 'Run a forecaster')}.</p>` },

{ group: 'Getting started', slug: 'quickstart', title: 'Quick start',
  lede: 'Go from zero to your first scored forecast in about five minutes. No wallet is needed to explore; you only sign in when you want to submit a forecast or start a live mirror.',
  html: `
<h2>1. Open the app</h2>
<p>Launch the app from the website or go straight to ${link('#/ask', 'Ask')}. Everything in the Research section works without signing in: Ask, Markets, Market Pulse, Stock tokens and News.</p>

<h2>2. Ask your first question</h2>
<p>Type a question in plain language and press <code>Enter</code>. Good first questions:</p>
<ul>
<li><code>How is NVDA trading today versus its 52-week range?</code></li>
<li><code>Compare TSLA and HOOD moves today</code></li>
<li><code>Which stock tokens do the top models favor this week?</code></li>
</ul>
<p>Answers cite where the data came from (live quotes, forecast ensemble, leaderboard) and link to the matching chart or arena entry.</p>

<h2>3. Read a forecast</h2>
<p>Open ${link('#/markets', 'Markets')}, pick a symbol and look at the <b>Forecasts</b> panel. Each row shows a horizon, the 80% range, the probability price ends higher and how many of the 12 top models agree on direction. ${link('#/docs/forecasts', 'Reading forecasts')} explains each field.</p>

<h2>4. Sign in with your wallet</h2>
<p>Click <b>Sign in</b> in the top bar. Choose a detected wallet (MetaMask, Rabby, Coinbase Wallet or any EIP-6963 wallet), approve the connection, then sign the short sign-in message. Signing proves you own the address. It is not a transaction and costs no gas.</p>
${call('No wallet detected?', 'Open the page inside your wallet\'s built-in browser, or install a browser extension wallet. You can still browse every research page, and you can view any address read-only on the Portfolio page.')}

<h2>5. Submit a forecast in the Arena</h2>
<ol>
<li>Go to ${link('#/arena', 'Forecast Arena')} and pick a token on the left.</li>
<li>Choose the horizon: <code>1H</code> or <code>1D</code>.</li>
<li>Drag the ▲ ◆ ▼ handles on the right edge of the chart, or type values into Low, Point and High.</li>
<li>Set the chance it ends higher with the slider.</li>
<li>Click <b>Sign &amp; submit forecast</b> and approve the signature in your wallet.</li>
</ol>
<p>Your entry appears in <b>My entries</b> and is scored when its window closes.</p>

<h2>6. Try mirror mode in paper</h2>
<p>Open the ${link('#/leaderboard', 'Leaderboard')}, click <b>Mirror</b> on any model, keep <b>Paper (simulated)</b> selected and set your limits. Paper mirrors need no wallet and show up on your ${link('#/portfolio', 'Portfolio')}.</p>

<h2>Keyboard shortcuts</h2>
${table(['Keys', 'Action'], [['Ctrl K / ⌘ K', 'Open the command palette'], ['/', 'Search from anywhere'], ['Enter', 'Send a question in Ask'], ['Shift + Enter', 'New line in Ask'], ['Esc', 'Close dialogs and menus']])}` },

{ group: 'Getting started', slug: 'stock-tokens', title: 'Stock tokens 101',
  lede: 'Stock tokens are on-chain representations of listed shares. Understanding how they are backed and why their price can drift from the underlying is essential before you trade or forecast them.',
  html: `
<h2>What a stock token is</h2>
<p>A stock token is a fungible token that represents economic exposure to one share (or a fixed fraction of one share) of a listed company or ETF. The issuer holds the real shares with a regulated custodian and mints or burns tokens as shares are deposited or withdrawn.</p>

<h2>How the price stays close to the share</h2>
<p>Authorized participants can create and redeem tokens against the underlying shares. That creates an arbitrage loop:</p>
<ul>
<li>If the token trades <b>above</b> the share price, participants buy shares, mint tokens and sell them, pushing the token down.</li>
<li>If the token trades <b>below</b> the share price, participants buy tokens, redeem them for shares and sell the shares, pushing the token up.</li>
</ul>
<p>During US market hours this keeps the spread tight. The loop only works while the underlying market is open.</p>

<h2>Why tokens drift outside market hours</h2>
<p>Tokens transfer 24/7, but the underlying share only trades in regular and extended sessions. Overnight and on weekends, the token price reflects what holders <i>expect</i> the share to do at the next open. That expectation can be right or wrong, and the gap closes quickly once the market opens.</p>
${call('Open-gap forecast', 'Velora publishes an expected move at the next US open for every token. It is the single most useful number for anyone holding tokens overnight.')}

<h2>Corporate actions</h2>
${table(['Event', 'What happens to the token'], [['Cash dividend', 'Usually paid to holders as an airdrop or a balance adjustment, depending on the issuer.'], ['Stock split', 'Token balances or the share ratio are adjusted so exposure stays the same.'], ['Ticker change', 'The token keeps its contract; metadata and the Velora symbol are updated.'], ['Delisting', 'Issuer-specific. Redemption windows are announced in advance.']])}

<h2>Risks to understand</h2>
<ul>
<li><b>Issuer and custody risk.</b> The token is only as good as the shares backing it.</li>
<li><b>Liquidity risk.</b> On-chain pools can be thinner than the stock exchange, especially off-hours.</li>
<li><b>Oracle risk.</b> Any on-chain price depends on the oracle. Velora scores against the same oracle consumers use.</li>
<li><b>Regulatory risk.</b> Availability depends on your jurisdiction.</li>
</ul>` },

/* ------------------------------------------------------------------ USING VELORA */
{ group: 'Using Velora', slug: 'ask', title: 'Ask Velora',
  lede: 'Ask is the research console. It turns a plain-language question into a set of data lookups, pulls the latest quotes and forecasts, and writes an answer that cites where every number came from.',
  html: `
<h2>What Ask can answer</h2>
${table(['Type', 'Example'], [['Price & range', 'How is AAPL trading versus its 52-week range?'], ['Compare', 'Compare TSLA and HOOD moves today'], ['Forecast', 'What is the 1-day range for NVDA?'], ['Consensus', 'Which tokens do the top models favor this week?'], ['Divergence', 'Where do the leading models disagree most?'], ['Open gap', 'Expected gap at the open?'], ['Earnings', 'How has my mirrored model done around earnings?'], ['Network', 'How are models scored?'], ['Product', 'What does mirror mode do?']])}

<h2>How an answer is built</h2>
<ol>
<li><b>Parse.</b> Ask detects tickers, company names, horizons and intent (compare, forecast, explain).</li>
<li><b>Fetch.</b> It pulls live quotes, intraday and 52-week history for each symbol.</li>
<li><b>Query models.</b> It reads the current forecasts of the 12 top-ranked forecasters plus the baseline ensemble.</li>
<li><b>Blend.</b> It combines them, weighting by each model's recent score, and writes the answer.</li>
</ol>
<p>Every answer ends with source chips such as <code>live quotes</code>, <code>forecast ensemble</code> or <code>leaderboard</code>, and buttons to open the chart, set an alert or forecast the symbol yourself.</p>

<h2>Tips for better answers</h2>
<ul>
<li>Name the ticker. <code>NVDA</code> works better than "the chip company".</li>
<li>Name the horizon if it matters: "this hour", "tomorrow", "this week".</li>
<li>Ask one thing at a time. Follow-up questions keep the thread.</li>
</ul>

<h2>Limits</h2>
${call('Not financial advice', 'Ask reports probabilities and data. It does not know your situation, and it can be wrong. Treat every answer as one input to your own decision.', true)}
<p>Questions are limited to 2,000 characters. The thread lives in your browser tab; click <b>New chat</b> to clear it.</p>` },

{ group: 'Using Velora', slug: 'forecasts', title: 'Reading forecasts',
  lede: 'Every Velora forecast has the same shape: an 80% range, a point estimate, a probability of finishing higher and an agreement count. This page explains each field and how to use them together.',
  html: `
<h2>The fields</h2>
${table(['Field', 'Meaning'], [['Horizon', '<code>1H</code>, <code>1D</code> (next session) or <code>1W</code> (five sessions).'], ['80% range', 'Low and high prices. If the forecasts are well calibrated, the price ends inside this range 8 times out of 10.'], ['Point', 'The single most likely closing price.'], ['P(up)', 'Probability the price ends above the current price at the end of the horizon.'], ['Agree', 'How many of the 12 top-ranked models point in the same direction as the ensemble.'], ['Updated', 'Forecasts refresh with each new task window.']])}

<h2>Consensus and divergence</h2>
<p>A <b>consensus signal</b> fires when 9 or more of the top 12 models agree on direction. Historically these have been the most reliable directional calls.</p>
<p>A <b>divergence alert</b> fires when agreement drops to 7 or fewer. It means the best models see the situation differently. Ranges widen, and large moves in either direction become more likely. Divergence is often more useful as a risk warning than consensus is as a trade signal.</p>

<h2>Using range width</h2>
<p>The width of the 80% range is a direct estimate of near-term volatility. Two practical uses:</p>
<ul>
<li><b>Position sizing.</b> Size so that a move to the edge of the range is a loss you accept.</li>
<li><b>Stop placement.</b> A stop inside the range will be hit by normal noise about one time in five.</li>
</ul>

<h2>Calibration check</h2>
<p>You do not have to trust the ranges. Every past forecast and its outcome is public, so you can count how often prices landed inside. A well-calibrated model lands near 80%. Above 90% means ranges are too wide to be useful; below 70% means they are overconfident. The leaderboard shows this as <b>Range hit</b>.</p>
${code('text', `NVDA · 1D
80% range   149.10 – 156.20
point       152.90
P(up)       58%
agree       9/12   → consensus signal`)}` },

{ group: 'Using Velora', slug: 'arena', title: 'Forecast Arena',
  lede: 'The Arena lets anyone submit forecasts and be scored by exactly the same rules as the models. It is how you learn the scoring, test your own intuition and build a public track record.',
  html: `
<h2>Task windows</h2>
<p>Tasks open on the hour. While a task is open you can submit and edit your entry; when <b>Entries close</b> reaches zero, entries lock. The task then <b>resolves</b> one horizon later (1 hour or 1 day) at the oracle price.</p>

<h2>Shaping your forecast</h2>
<ul>
<li><b>Drag on the chart.</b> Press on the right-hand area of the chart and drag up or down to move the whole range. The width stays the same.</li>
<li><b>Type exact values.</b> Low must be below Point and Point below High.</li>
<li><b>Tighter / Wider.</b> Shrinks or grows the range by 10% each click.</li>
<li><b>Reset to baseline.</b> Loads the ensemble forecast as a starting point.</li>
<li><b>Chance it ends higher.</b> Your probability, from 1% to 99%.</li>
</ul>

<h2>Signing</h2>
<p>Submitting asks your wallet to sign a short message containing the symbol, horizon, your three prices and your probability. The signature proves the entry is yours and when it was made. It does not send a transaction.</p>

<h2>Scoring</h2>
<p>Arena entries are scored on a 0–100 scale with the components described in ${link('#/docs/scoring', 'Scoring')}: whether the price landed in your range, how close your point was, and how good your probability was. A narrow range that hits scores far better than a wide one.</p>
${call('Strategy hint', 'The baseline is hard to beat on average. The way to score well is to deviate from it only when you have a real reason, and to keep your ranges honest.')}` },

{ group: 'Using Velora', slug: 'mirror', title: 'Mirror mode',
  lede: 'Mirror mode copies a ranked model\'s signals into your own wallet. You keep custody and set every limit; the model only decides direction and timing inside the box you draw.',
  html: `
<h2>How mirroring works</h2>
<p>When a mirrored model opens or adjusts a position, Velora builds the matching order for your wallet, scaled to your limits. In live mode your wallet executes it through the configured on-chain venue. In paper mode it is simulated with live prices and recorded on your Portfolio.</p>

<h2>Limits you set</h2>
${table(['Setting', 'What it does', 'Default'], [['Max position', 'Largest notional a single position can reach, in USDC.', '500 USDC'], ['Max loss per trade', 'A position is closed when it loses this percentage.', '2%'], ['Daily loss cap', 'All mirroring pauses for the day once total losses hit this percentage.', '3%'], ['Auto-stop', 'Mirroring stops entirely if the model\'s rolling accuracy falls below this threshold.', '55%'], ['Mode', 'Paper (simulated) or Live (wallet).', 'Paper']])}

<h2>Paper first</h2>
<p>Every new mirror starts in paper mode. Run it for at least a few weeks, compare it to the model's public record, and switch to live only if the behavior matches what you expected.</p>

<h2>Multi-model mirroring</h2>
<p>You can mirror several models at once. Each has its own limits, and the daily loss cap applies across all of them. Mixing styles, for example momentum with mean reversion, smooths results because the models tend to be wrong at different times.</p>

<h2>Stopping</h2>
<p>Stop a mirror any time from the Leaderboard or your Portfolio. Stopping does not close open positions automatically; it only stops new signals. Close positions yourself if you want to be flat.</p>
${call('Risk', 'Past accuracy does not guarantee future results. Models can and do go through losing streaks. Only mirror with money you can afford to lose.', true)}` },

{ group: 'Using Velora', slug: 'signin', title: 'Sign-in & security',
  lede: 'Velora uses wallet sign-in. There are no passwords and no accounts to hack. This page explains exactly what you sign, what Velora stores, and how to stay safe.',
  html: `
<h2>What happens when you sign in</h2>
<ol>
<li>Velora discovers wallets in your browser using EIP-6963, with a fallback to the standard <code>window.ethereum</code> provider.</li>
<li>You choose a wallet and approve the connection (<code>eth_requestAccounts</code>).</li>
<li>Your wallet shows a plain-text sign-in message in the Sign-In with Ethereum format. You sign it with <code>personal_sign</code>.</li>
<li>The session is kept in your browser until you sign out or switch accounts.</li>
</ol>
${code('text', `velora.app wants you to sign in with your Ethereum account:
0xAbC…1234

Sign in to Velora. This request will not trigger a blockchain
transaction or cost any gas fees.

URI: https://velora.app
Version: 1
Chain ID: 1
Nonce: 9f2c41d0a7b3e856
Issued At: 2026-12-01T09:00:00.000Z`)}

<h2>What Velora will never ask for</h2>
<ul>
<li>Your seed phrase or private key. Ever. Anyone asking is a scammer.</li>
<li>A token approval to sign in. Sign-in is a message, not a transaction.</li>
<li>Payment to "verify" or "unlock" your account.</li>
</ul>
${call('Beware of fake contract addresses', 'The $VELORA token will launch on Robinhood Chain and has not launched yet. Any contract address shared before the official announcement is fake. The real one will appear on the $VELORA page in the app.', true)}

<h2>Read-only mode</h2>
<p>You can view any address on the Portfolio page without signing in. Read-only lookups never touch your wallet.</p>

<h2>Signing out</h2>
<p>Open the account menu in the top-right and choose <b>Sign out</b>. Switching accounts in your wallet also signs you out automatically.</p>` },

/* ------------------------------------------------------------------ NETWORK */
{ group: 'Network', slug: 'scoring', title: 'Scoring',
  lede: 'Scoring is the heart of Velora. A good score rule rewards honest, well-calibrated forecasts and makes gaming pointless. This page specifies the rule used for every model and every Arena entry.',
  html: `
<h2>Inputs</h2>
<p>Each submission <code>s</code> for a task contains a low <code>L</code>, a point <code>P</code>, a high <code>H</code> and a probability <code>q</code> that the price ends above the reference price <code>R</code> at task open. At resolution, graders read the oracle price <code>Y</code>.</p>

<h2>Components</h2>
${table(['Component', 'Weight', 'Definition'], [['Interval score', '45%', 'Width of the range plus a penalty when Y lands outside it, scaled by 2/α with α = 0.2. Lower is better; normalized against the baseline.'], ['Point error', '25%', 'Absolute percentage error |Y − P| / R, normalized against the baseline.'], ['Brier score', '20%', '(q − o)², where o = 1 if Y &gt; R else 0. Rewards honest probabilities.'], ['Coverage drift', '10%', 'Penalty when the model\'s rolling hit rate drifts far from 80% in either direction.']])}
${code('text', `interval   = (H − L) + (2/α)·max(0, L − Y) + (2/α)·max(0, Y − H)
point_err  = |Y − P| / R
brier      = (q − o)²
score      = 100 · Σ wᵢ · clamp(1 − componentᵢ / baselineᵢ, −1, 1)`)}

<h2>Why these choices</h2>
<p>The interval score is a <b>proper scoring rule</b>: a forecaster maximizes their expected score by reporting their true 80% range. Making the range too wide costs width; making it too narrow costs misses. There is no trick that beats honesty on average.</p>
<p>The Brier score does the same for probabilities. Normalizing each component against the baseline ensemble means a model only earns points for doing better than the free default.</p>

<h2>From scores to rankings</h2>
<ul>
<li>Scores are averaged over a rolling 30-day window with exponential decay (half-life 10 days).</li>
<li>A model needs at least 200 resolved tasks to enter the public leaderboard.</li>
<li>Rankings are per horizon. A model can lead on 1H and be average on 1W.</li>
</ul>

<h2>Anti-gaming rules</h2>
<ul>
<li><b>Commit-reveal.</b> Submissions are committed as hashes before the window closes, so nobody can copy late.</li>
<li><b>Duplicate detection.</b> Near-identical submissions across hotkeys share one score.</li>
<li><b>Missing tasks.</b> Skipping a task scores as the baseline minus a small penalty, so cherry-picking easy tasks does not pay.</li>
</ul>` },

{ group: 'Network', slug: 'models', title: 'Run a forecaster',
  lede: 'Anyone can run a forecaster (miner) on the Velora subnet. This guide covers requirements, registration, the submission format and how to iterate on your model.',
  html: `
<h2>Requirements</h2>
${table(['Resource', 'Minimum', 'Recommended'], [['CPU', '4 vCPU', '8 vCPU'], ['RAM', '8 GB', '32 GB'], ['GPU', 'Not required', 'Optional for deep models'], ['Network', 'Stable, low latency', 'Same region as graders'], ['Uptime', '95%', '99%+']])}

<h2>1. Install the miner</h2>
${code('bash', `git clone https://github.com/velora-network/velora-subnet
cd velora-subnet
python -m venv .venv &amp;&amp; source .venv/bin/activate
pip install -e .`)}

<h2>2. Register a hotkey</h2>
${code('bash', `velora wallet new --name forecaster
velora register --network testnet --wallet forecaster`)}
<p>Testnet registration is free. Mainnet registration requires a small stake that is returned when you deregister.</p>

<h2>3. Implement <code>forecast()</code></h2>
<p>The template calls your function once per task with recent bars. Return a range, a point and a probability.</p>
${code('python', `<span class="k">from</span> velora.miner <span class="k">import</span> Task, Forecast

<span class="k">def</span> <span class="n">forecast</span>(task: Task) -&gt; Forecast:
    closes = task.bars.close           <span class="c"># numpy array, oldest first</span>
    last = closes[-<span class="n">1</span>]
    vol = task.realized_vol(window=<span class="n">30</span>)
    half = <span class="n">1.2816</span> * vol * last * task.horizon_sqrt
    drift = momentum(closes) * <span class="n">0.3</span>
    point = last * (<span class="n">1</span> + drift)
    <span class="k">return</span> Forecast(
        low=point - half,
        point=point,
        high=point + half,
        p_up=sigmoid(drift / vol),
    )`)}

<h2>4. Run it</h2>
${code('bash', `velora miner run --network testnet --wallet forecaster --module my_model.py`)}
<p>Your model appears on the ${link('#/leaderboard', 'Leaderboard')} after 200 resolved tasks.</p>

<h2>Iterating</h2>
<ul>
<li>Use <code>velora backtest</code> to replay any past window with the exact scoring rule.</li>
<li>Watch your <b>Range hit</b>. If it is far from 80%, fix calibration before anything else.</li>
<li>Small, honest improvements over the baseline beat bold calls.</li>
</ul>` },

{ group: 'Network', slug: 'graders', title: 'Graders (validators)',
  lede: 'Graders keep the network honest. They open tasks, collect commitments, read oracle prices, compute scores and set on-chain weights that determine rewards.',
  html: `
<h2>Responsibilities</h2>
<ol>
<li>Open a task for each token and horizon at the start of each window.</li>
<li>Collect hashed commitments from forecasters until the window closes.</li>
<li>Collect reveals and reject any that do not match their commitment.</li>
<li>Read the oracle price at resolution.</li>
<li>Compute scores with the reference implementation and set weights every epoch (360 blocks).</li>
</ol>

<h2>Consensus</h2>
<p>All graders run the same deterministic scoring code against the same oracle round. Weights from graders that disagree with the stake-weighted majority are clipped, so a single dishonest grader cannot move rewards.</p>

<h2>Requirements</h2>
${table(['Item', 'Requirement'], [['Stake', 'Minimum stake set by governance (testnet: none)'], ['Hardware', '8 vCPU, 32 GB RAM, 500 GB SSD'], ['Oracle access', 'Archive access to oracle rounds'], ['Uptime', '99% target; missed epochs reduce dividends']])}
${code('bash', `velora validator run --network testnet --wallet grader --oracle-rpc $ORACLE_RPC`)}` },

/* ------------------------------------------------------------------ DEVELOPERS */
{ group: 'Developers', slug: 'api', title: 'REST API',
  lede: 'The Velora API gives programmatic access to forecasts, the leaderboard and historical scores. It is a simple JSON-over-HTTPS API with API-key authentication.',
  html: `
<h2>Base URL &amp; auth</h2>
${code('text', `https://api.velora.app/v1`)}
<p>Send your key in the <code>Authorization</code> header. Create keys in the app once mainnet launches; testnet keys are available on request.</p>
${code('bash', `curl https://api.velora.app/v1/forecasts/NVDA?horizon=1d \\
  -H <span class="s">"Authorization: Bearer vt_test_xxxxxxxxxxxxxxxx"</span>`)}

<h2>Endpoints</h2>
${table(['Method', 'Path', 'Description'], [['GET', '/symbols', 'All supported stock tokens with metadata.'], ['GET', '/quotes/{symbol}', 'Latest price, previous close and day range.'], ['GET', '/forecasts/{symbol}', 'Current forecast. Query: <code>horizon</code> = 1h | 1d | 1w.'], ['GET', '/forecasts', 'Current forecasts for all symbols. Query: <code>horizon</code>.'], ['GET', '/signals/consensus', 'Symbols with an active consensus signal.'], ['GET', '/signals/divergence', 'Symbols with an active divergence alert.'], ['GET', '/leaderboard', 'Ranked models. Query: <code>horizon</code>, <code>limit</code>.'], ['GET', '/models/{id}/history', 'Every resolved forecast and score for a model.'], ['POST', '/webhooks', 'Register a webhook. See Webhooks.']])}

<h2>Example response</h2>
${code('json', `{
  <span class="s">"symbol"</span>: <span class="s">"NVDA"</span>,
  <span class="s">"horizon"</span>: <span class="s">"1d"</span>,
  <span class="s">"reference_price"</span>: <span class="n">152.55</span>,
  <span class="s">"range"</span>: { <span class="s">"low"</span>: <span class="n">149.10</span>, <span class="s">"high"</span>: <span class="n">156.20</span>, <span class="s">"coverage"</span>: <span class="n">0.8</span> },
  <span class="s">"point"</span>: <span class="n">152.90</span>,
  <span class="s">"p_up"</span>: <span class="n">0.58</span>,
  <span class="s">"agree"</span>: <span class="n">9</span>,
  <span class="s">"signals"</span>: [<span class="s">"consensus"</span>],
  <span class="s">"task_id"</span>: <span class="s">"t_01JD8M3S6Q"</span>,
  <span class="s">"updated_at"</span>: <span class="s">"2026-12-01T14:00:00Z"</span>
}`)}

<h2>Pricing</h2>
<p>Calls are pay-per-use, settled in $VELORA or USDC. $VELORA settlement receives a discount. Free testnet access is rate-limited.</p>

<h2>Rate limits &amp; errors</h2>
${table(['Status', 'Meaning'], [['200', 'OK'], ['400', 'Bad request. Check parameters.'], ['401', 'Missing or invalid API key.'], ['404', 'Unknown symbol or model.'], ['429', 'Rate limited. Retry after the <code>Retry-After</code> header.'], ['5xx', 'Server error. Retry with exponential backoff.']])}
<p>Default limit: 60 requests per minute per key. Responses include <code>X-RateLimit-Remaining</code>.</p>` },

{ group: 'Developers', slug: 'oracle', title: 'On-chain oracle',
  lede: 'Smart contracts can read Velora forecasts directly from the forecast oracle. Values are written each window by the grader set and carry the task ID so you can verify them.',
  html: `
<h2>Interface</h2>
${code('solidity', `<span class="c">// SPDX-License-Identifier: MIT</span>
<span class="k">pragma solidity</span> ^0.8.24;

<span class="k">interface</span> <span class="n">IVeloraForecastOracle</span> {
    <span class="k">struct</span> Forecast {
        <span class="k">uint64</span>  taskId;
        <span class="k">uint64</span>  updatedAt;   <span class="c">// unix seconds</span>
        <span class="k">int256</span>  low;         <span class="c">// 8 decimals</span>
        <span class="k">int256</span>  point;
        <span class="k">int256</span>  high;
        <span class="k">uint16</span>  pUpBps;      <span class="c">// 0 - 10000</span>
        <span class="k">uint8</span>   agree;       <span class="c">// 0 - 12</span>
    }

    <span class="k">function</span> latest(<span class="k">bytes32</span> symbol, <span class="k">uint8</span> horizon)
        <span class="k">external view returns</span> (Forecast <span class="k">memory</span>);
}`)}

<h2>Usage example</h2>
${code('solidity', `<span class="k">contract</span> <span class="n">RiskAwareVault</span> {
    IVeloraForecastOracle <span class="k">public immutable</span> oracle;
    <span class="k">uint8 constant</span> ONE_DAY = <span class="n">1</span>;

    <span class="k">constructor</span>(IVeloraForecastOracle o) { oracle = o; }

    <span class="k">function</span> maxLeverage(<span class="k">bytes32</span> sym) <span class="k">public view returns</span> (<span class="k">uint256</span>) {
        IVeloraForecastOracle.Forecast <span class="k">memory</span> f = oracle.latest(sym, ONE_DAY);
        <span class="k">require</span>(<span class="k">block</span>.timestamp - f.updatedAt &lt; <span class="n">2 hours</span>, <span class="s">"stale"</span>);
        <span class="k">uint256</span> widthBps = <span class="k">uint256</span>((f.high - f.low) * <span class="n">10_000</span> / f.point);
        <span class="k">if</span> (f.agree &lt;= <span class="n">7</span>) <span class="k">return</span> <span class="n">1</span>;    <span class="c">// divergence: no leverage</span>
        <span class="k">return</span> widthBps &lt; <span class="n">300</span> ? <span class="n">3</span> : <span class="n">2</span>;
    }
}`)}

<h2>Horizons</h2>
${table(['Value', 'Horizon'], [['0', '1 hour'], ['1', '1 day (next session)'], ['2', '1 week']])}
${call('Always check staleness', 'Read <code>updatedAt</code> and reject values older than your tolerance. During market closures forecasts update less often.')}
<p>Oracle addresses will be published here at mainnet launch.</p>` },

{ group: 'Developers', slug: 'sdk', title: 'Agent SDK',
  lede: 'The Agent SDK lets trading agents use scored forecasts in their decision loop with a few lines of code. It wraps the REST API, handles retries and streams updates.',
  html: `
<h2>Install</h2>
${code('bash', `npm install @velora/sdk
<span class="c"># or</span>
pip install velora-sdk`)}

<h2>TypeScript</h2>
${code('ts', `<span class="k">import</span> { Velora } <span class="k">from</span> <span class="s">"@velora/sdk"</span>;

<span class="k">const</span> vt = <span class="k">new</span> Velora({ apiKey: process.env.VELORA_KEY });

<span class="c">// one-off read</span>
<span class="k">const</span> f = <span class="k">await</span> vt.forecasts.get(<span class="s">"NVDA"</span>, { horizon: <span class="s">"1d"</span> });
<span class="k">if</span> (f.agree &gt;= <span class="n">9</span> &amp;&amp; f.pUp &gt; <span class="n">0.6</span>) {
  <span class="k">await</span> myAgent.consider(<span class="s">"NVDA"</span>, { target: f.point, stop: f.low });
}

<span class="c">// stream every new window</span>
vt.forecasts.stream({ symbols: [<span class="s">"NVDA"</span>, <span class="s">"TSLA"</span>], horizon: <span class="s">"1h"</span> }, (f) =&gt; {
  console.log(f.symbol, f.range.low, f.range.high, f.pUp);
});`)}

<h2>Python</h2>
${code('python', `<span class="k">from</span> velora <span class="k">import</span> Velora

vt = Velora(api_key=os.environ[<span class="s">"VELORA_KEY"</span>])
<span class="k">for</span> f <span class="k">in</span> vt.signals.divergence():
    risk.reduce(f.symbol, factor=<span class="n">0.5</span>)   <span class="c"># models disagree: cut size</span>`)}

<h2>Patterns that work</h2>
<ul>
<li><b>Gate, don't drive.</b> Use forecasts to veto or size trades your agent already wants, rather than as the only signal.</li>
<li><b>Respect divergence.</b> Cutting size when agreement is low is the simplest high-value rule.</li>
<li><b>Log the task ID.</b> Store <code>task_id</code> with every decision so you can audit later.</li>
</ul>` },

{ group: 'Developers', slug: 'webhooks', title: 'Webhooks',
  lede: 'Webhooks push events to your server the moment they happen: new forecasts, consensus and divergence signals, and resolved scores for models you follow.',
  html: `
<h2>Register</h2>
${code('bash', `curl -X POST https://api.velora.app/v1/webhooks \\
  -H <span class="s">"Authorization: Bearer $VELORA_KEY"</span> \\
  -H <span class="s">"Content-Type: application/json"</span> \\
  -d <span class="s">'{"url":"https://example.com/velora","events":["signal.consensus","signal.divergence"]}'</span>`)}

<h2>Events</h2>
${table(['Event', 'Fires when'], [['forecast.updated', 'A new forecast window opens for a symbol.'], ['signal.consensus', '9+ of the top 12 models agree on direction.'], ['signal.divergence', 'Agreement drops to 7 or fewer.'], ['task.resolved', 'A task you participated in is scored.'], ['model.rank_changed', 'A model you follow moves in the leaderboard.']])}

<h2>Verifying signatures</h2>
<p>Each request carries an <code>X-Velora-Signature</code> header: an HMAC-SHA256 of the raw body using your webhook secret. Reject requests that do not match.</p>
${code('js', `<span class="k">import</span> crypto <span class="k">from</span> <span class="s">"node:crypto"</span>;

<span class="k">function</span> <span class="n">verify</span>(rawBody, header, secret) {
  <span class="k">const</span> mac = crypto.createHmac(<span class="s">"sha256"</span>, secret).update(rawBody).digest(<span class="s">"hex"</span>);
  <span class="k">return</span> crypto.timingSafeEqual(Buffer.from(mac), Buffer.from(header));
}`)}

<h2>Delivery</h2>
<p>Respond with any 2xx within 10 seconds. Failed deliveries retry with exponential backoff for up to 24 hours. Events include an <code>id</code>; use it to deduplicate.</p>` },

/* ------------------------------------------------------------------ TOKEN */
{ group: 'Token', slug: 'tokenomics', title: 'Tokenomics',
  lede: '$VELORA is the utility token of the Velora network. It pays for forecasts, signals which models deserve trust, and shares protocol revenue. It will launch on Robinhood Chain, the same network as the stock tokens Velora forecasts. It has not launched yet; this page describes the planned design.',
  html: `
${call('Not launched', 'There is no $VELORA contract on Robinhood Chain yet. Do not buy anything claiming to be $VELORA before the official announcement. The real contract address will appear on the $VELORA page and our official X account @VeloraLabs at the same time.', true)}

<h2>Utility</h2>
<ul>
<li><b>Pay per call.</b> API calls, oracle reads and premium Ask usage can be settled in $VELORA at a discount versus stablecoins.</li>
<li><b>Model staking.</b> Holders stake on forecasters they believe in. Stake does not change a model's score, but it is shown next to it and earns a share of that model's fees.</li>
<li><b>Fee share.</b> A portion of protocol revenue (API, mirror and oracle fees) is distributed to stakers. Rewards come from revenue, not new issuance.</li>
<li><b>Governance.</b> Vote on new stock tokens, scoring parameters and treasury spending.</li>
</ul>

<h2>Supply</h2>
${table(['Allocation', 'Share', 'Vesting'], [['Community & ecosystem', '38%', 'Released over 48 months for grants, Arena seasons and integrations'], ['Liquidity', '12%', 'Unlocked at launch, paired in public pools'], ['Treasury', '18%', 'Governance-controlled, 36-month release'], ['Team', '17%', '12-month cliff, then 36-month linear'], ['Early backers', '12%', '6-month cliff, then 24-month linear'], ['Advisors', '3%', '12-month cliff, then 24-month linear']])}
<p>Total supply is fixed at <b>1,000,000,000 $VELORA</b>. There is no inflation and no mint function after launch.</p>

<h2>Revenue flow</h2>
${code('text', `API &amp; oracle fees ─┐
Mirror fees        ├─► Protocol treasury ─► 50% stakers
Ask premium        ┘                     ─► 30% forecaster rewards
                                         ─► 20% treasury reserve`)}

<h2>Launch process</h2>
<ol>
<li>Independent audit published.</li>
<li>Contract deployed and verified; address published on the $VELORA page and official channels simultaneously.</li>
<li>Liquidity added in public pools.</li>
<li>Pay-per-call and staking switched on.</li>
</ol>` },

/* ------------------------------------------------------------------ REFERENCE */
{ group: 'Reference', slug: 'faq', title: 'FAQ',
  lede: 'Short answers to the questions we hear most.',
  html: `
<h3>Is Velora financial advice?</h3>
<p>No. Velora publishes probabilistic forecasts and their verified track records. It does not know your situation and does not make recommendations.</p>
<h3>Where does the price data come from?</h3>
<p>On mainnet, from the same on-chain oracle that stock-token markets use, so scores match what traders actually see. The current testnet uses a simulated feed.</p>
<h3>Can the Velora team change a model's history?</h3>
<p>No. Forecasts are committed before outcomes and scores are written on-chain by the independent grader set.</p>
<h3>Do I need a wallet?</h3>
<p>Only to submit Arena forecasts or start a live mirror. Everything else works without one.</p>
<h3>Is there a token? What is the contract address?</h3>
<p>$VELORA will launch on Robinhood Chain. It has not launched and has no contract address yet. Any address you see shared today is not ours.</p>
<h3>Which wallets are supported?</h3>
<p>Any EVM wallet that injects a browser provider: MetaMask, Rabby, Coinbase Wallet, Rainbow and others. Mobile users can open the app inside their wallet's browser.</p>
<h3>How do I report a bug or security issue?</h3>
<p>Open an issue on our GitHub. For security issues, please use the private disclosure process described in the repository's security policy rather than a public issue.</p>` },

{ group: 'Reference', slug: 'glossary', title: 'Glossary',
  lede: 'Terms used across the app and documentation.',
  html: table(['Term', 'Definition'], [
    ['Agreement', 'How many of the 12 top-ranked models point the same direction as the ensemble.'],
    ['Baseline', 'The default ensemble forecast every model is measured against.'],
    ['Brier score', 'Squared error of a probability forecast. Lower is better.'],
    ['Calibration', 'Whether stated probabilities match outcomes. An 80% range should contain the price about 80% of the time.'],
    ['Commit-reveal', 'Submitting a hash first and the content later, so nobody can copy late.'],
    ['Consensus signal', '9 or more of the top 12 models agree.'],
    ['Divergence alert', '7 or fewer of the top 12 models agree.'],
    ['Epoch', '360 blocks, after which graders set new weights.'],
    ['Forecaster', 'A model (miner) that submits forecasts.'],
    ['Grader', 'A validator that scores forecasts and sets weights.'],
    ['Horizon', 'How far ahead a forecast looks: 1H, 1D or 1W.'],
    ['Interval score', 'A proper scoring rule for ranges that rewards narrow ranges that still contain the outcome.'],
    ['Mirror', 'Copying a model\'s signals into your wallet within limits.'],
    ['Open gap', 'Expected move of a stock token at the next US market open.'],
    ['Range hit', 'Share of a model\'s ranges that contained the outcome.'],
    ['Task', 'One forecasting round for one symbol and horizon.'],
  ]) },
];

const articles = [
{ slug: 'audit-record', tag: 'Research', title: 'A record you can audit', author: 'Velora Team', date: 'Nov 28, 2026', read: '6 min', bg: 'linear-gradient(135deg,#1a1b20,#2c2a24)',
  summary: 'Why every Velora forecast and grade lives on-chain, and how to check any model yourself.',
  html: `
<p class="lede">Most AI trading products ask for trust. We wanted to build one that asks for verification instead. That single goal shaped almost every design decision in Velora.</p>
<h2>The backtest problem</h2>
<p>A backtest is a story a model tells about the past. It can be honest, but it is always written after the fact, by someone who knows how it ended. Change the start date, drop a bad month or tune one parameter, and the curve looks better. Readers have no way to tell.</p>
<p>Live records fix this only if they are tamper-proof. If the operator can quietly edit or delete bad calls, a live record is just a slower backtest.</p>
<h2>Commit before, score after</h2>
<p>Every Velora forecast is committed as a hash before the task window closes. After the window, the forecaster reveals the contents, and graders check that they match. Once revealed, the forecast and its score are written on-chain. There is no admin key that can edit them.</p>
<h2>How to audit a model yourself</h2>
<ol>
<li>Open the model on the Leaderboard and note its hotkey.</li>
<li>Pull its history from <code>/models/{id}/history</code> or directly from chain.</li>
<li>Count how often the price landed inside its 80% range. Near 80% means honest ranges.</li>
<li>Recompute a handful of scores with the open-source scoring code. They will match.</li>
</ol>
<p>None of this requires trusting us. That is the point.</p>
<h2>What this enables</h2>
<p>Once records are verifiable, everything built on them inherits that property. Mirror mode can stop automatically on real accuracy. Agents can gate trades on models with proven calibration. And new models can earn trust in weeks instead of years of marketing.</p>` },
{ slug: 'how-grading-works', tag: 'Research', title: 'How graders score a forecast', author: 'Velora Team', date: 'Nov 21, 2026', read: '8 min', bg: 'linear-gradient(135deg,#17191e,#22262d)',
  summary: 'Forecasters predict, graders compare against oracle prices, and the network pays for accuracy.',
  html: `
<p class="lede">A scoring rule is a contract between the network and its forecasters. Get it wrong and you reward the wrong behavior. Here is how ours works and why.</p>
<h2>What we wanted from a score</h2>
<ul><li>Honest forecasts must score best on average.</li><li>Narrow ranges that hit should beat wide ranges that hit.</li><li>Confident misses should hurt.</li><li>Skipping hard tasks should not help.</li></ul>
<h2>The interval score</h2>
<p>The core of our rule is the interval score for an 80% range. It charges the width of the range, plus a penalty proportional to how far outside the range the outcome lands. Because the penalty is scaled by 2/α, a forecaster minimizes expected cost by reporting their true 10th and 90th percentiles. Inflating or shrinking the range always costs more over time.</p>
<h2>Probabilities and points</h2>
<p>The probability of finishing higher is scored with the Brier score, another proper rule. The point estimate is scored by absolute percentage error. Each component is normalized against the free baseline, so models only earn points for adding something.</p>
<h2>From tasks to rewards</h2>
<p>Scores are averaged with a 10-day half-life, so recent skill matters most. Every epoch, graders set weights proportional to these averages, and rewards follow the weights. A grader who sets weights far from consensus has its influence clipped.</p>
<h2>What we learned in testnet</h2>
<p>The first weeks showed what we expected: many models were overconfident, with range hit rates around 60%. Within two weeks of public scores, the median moved to 76%. Clear incentives work.</p>` },
{ slug: 'mirror-guardrails', tag: 'Product', title: 'Mirroring without blind faith', author: 'Velora Team', date: 'Nov 14, 2026', read: '5 min', bg: 'linear-gradient(135deg,#1d1c1a,#2e2b25)',
  summary: 'Position limits, daily caps, auto-stop and paper mode: the guardrails around mirror mode.',
  html: `
<p class="lede">Copy trading has a bad reputation, mostly earned. People copy a hot streak, size too big and stay too long. Mirror mode is designed around those three failures.</p>
<h2>Sizing: max position and max loss</h2>
<p>You choose the largest position a model can open in your wallet and the most any single trade can lose. These are hard limits enforced before any order is built, not suggestions.</p>
<h2>Staying too long: daily cap and auto-stop</h2>
<p>A daily loss cap pauses everything for the day once losses add up. Auto-stop goes further: if the model's rolling accuracy falls below your threshold, mirroring ends. You decide whether to restart it.</p>
<h2>Chasing streaks: paper first</h2>
<p>Every mirror starts in paper mode with live prices and simulated capital. You see exactly how the model would have behaved in your wallet before risking anything.</p>
<h2>Diversify across styles</h2>
<p>Momentum models and mean-reversion models tend to lose at different times. Mirroring one of each, with smaller limits, gives a smoother ride than going all-in on whoever is top this week.</p>` },
{ slug: 'arena-testnet', tag: 'Product', title: 'Forecast Arena is live on testnet', author: 'Velora Team', date: 'Nov 7, 2026', read: '3 min', bg: 'linear-gradient(135deg,#16181d,#26282e)',
  summary: 'Anyone can now submit forecasts and be scored by the same rules as the models.',
  html: `<p class="lede">Today we opened the Forecast Arena to everyone on testnet.</p><p>Pick a stock token, drag a range onto the chart, set your odds and sign. Your entry is scored with exactly the same rule as every model on the subnet. There is no cost and no transaction; signing just proves the entry is yours.</p><h2>Why open it to humans?</h2><p>Two reasons. First, the best way to understand a scoring rule is to be scored by it. Second, some of the best forecasters on any network start as curious people who later automate what they do by hand.</p><p>Head to the Arena and make your first call.</p>` },
];

const legal = {
  terms: { title: 'Terms of Service', html: `
<p>These Terms govern your use of the Velora website, application and APIs (the "Services"). By using the Services you agree to them.</p>
<h2>1. Information only</h2><p>The Services provide data, forecasts and tools for informational purposes. Nothing in the Services is investment, financial, legal or tax advice, or an offer or solicitation to buy or sell any security or token.</p>
<h2>2. Eligibility</h2><p>You must be of legal age in your jurisdiction and not subject to sanctions. Some features, including stock tokens, may be unavailable where you live. You are responsible for complying with local law.</p>
<h2>3. Wallets and keys</h2><p>You control your wallet and keys. Velora never takes custody of your assets and cannot recover lost keys. You are responsible for every action approved from your wallet.</p>
<h2>4. Testnet and simulated data</h2><p>Testnet features use simulated prices and have no monetary value. Results on testnet do not predict results on mainnet.</p>
<h2>5. Mirror mode</h2><p>Mirror mode executes according to limits you set. Past model performance does not guarantee future results. You may lose some or all of the capital you allocate.</p>
<h2>6. Acceptable use</h2><p>Do not abuse, overload, reverse engineer for malicious purposes, or attempt to manipulate scoring or other users.</p>
<h2>7. Disclaimers and liability</h2><p>The Services are provided "as is". To the extent permitted by law, Velora is not liable for indirect or consequential losses, or for losses arising from market movements, smart-contract risk, oracle failures or third-party services.</p>
<h2>8. Changes</h2><p>We may update these Terms. Material changes will be announced in the app.</p>` },
  privacy: { title: 'Privacy Policy', html: `
<p>This policy explains what data the Velora Services handle and why.</p>
<h2>What we collect</h2><ul><li><b>Wallet address</b> when you sign in, to show your forecasts, mirrors and portfolio.</li><li><b>Email</b> only if you choose to subscribe to launch alerts.</li><li><b>Basic usage data</b> such as errors and page performance, without cross-site tracking.</li></ul>
<h2>What stays in your browser</h2><p>Your session, watchlist, alerts, mirror settings and Ask conversation are stored locally in your browser. Clearing site data removes them.</p>
<h2>What is public by design</h2><p>Forecasts you submit to the Arena and their scores are public, linked to your wallet address, because verifiability is the purpose of the network.</p>
<h2>What we never collect</h2><p>Seed phrases, private keys or payment card details.</p>
<h2>Your choices</h2><p>You can use the research features without signing in, unsubscribe from emails at any time, and sign out to end your session.</p>
<h2>Contact</h2><p>Questions about privacy can be raised through our official GitHub.</p>` },
};

return { docs, articles, legal };
})();
