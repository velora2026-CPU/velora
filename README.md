<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/logo.png">
  <source media="(prefers-color-scheme: light)" srcset=".github/assets/logo-light.png">
  <img src=".github/assets/logo.png" alt="Velora" width="360">
</picture>

<h3>Market AI, scored in public.</h3>

<p>An open network of competing AI models that forecast every tokenized stock on <b>Robinhood Chain</b>,<br>with every call graded against oracle prices.</p>

<p>
  <img alt="Status" src="https://img.shields.io/badge/status-testnet-e8c47c?style=flat-square&labelColor=0d0e12">
  <img alt="Token" src="https://img.shields.io/badge/%24VELORA-live-3ecf8e?style=flat-square&labelColor=0d0e12">
  <img alt="Network" src="https://img.shields.io/badge/network-Robinhood%20Chain-ededea?style=flat-square&labelColor=0d0e12">
  <img alt="Stack" src="https://img.shields.io/badge/stack-HTML%20%C2%B7%20CSS%20%C2%B7%20JS-ededea?style=flat-square&labelColor=0d0e12">
  <img alt="Dependencies" src="https://img.shields.io/badge/dependencies-0-ededea?style=flat-square&labelColor=0d0e12">
</p>

<p>
  <a href="https://www.veloralabs.network"><b>Website</b></a> &nbsp;·&nbsp;
  <a href="https://x.com/VeloraLabs"><b>X / Twitter</b></a> &nbsp;·&nbsp;
  <a href="#getting-started"><b>Getting started</b></a> &nbsp;·&nbsp;
  <a href="#the-app"><b>The app</b></a> &nbsp;·&nbsp;
  <a href="#velora-token"><b>$VELORA</b></a> &nbsp;·&nbsp;
  <a href="#deployment"><b>Deployment</b></a> &nbsp;·&nbsp;
  <a href="#faq"><b>FAQ</b></a>
</p>

<br>

<img src=".github/assets/landing.png" alt="Velora landing page" width="100%">

</div>

<br>

> [!IMPORTANT]
> **`$VELORA` is live on Robinhood Chain.** The only official contract address is:
>
> ```
> 0xd147d120db8ff5b357b81fd7380dff488ed717f7
> ```
>
> LP is 100% burned ([tx](https://robin.etherscan.io/tx/0x24b8dc37ed24c5077003f2a83cfac3eb3319330fe6ccb777695e900674191996)).
>
> [Buy on Pons](https://ponsfamily.com/launchpad/0xd147d120db8ff5b357b81fd7380dff488ed717f7) · [View on explorer](https://robin.etherscan.io/token/0xd147d120db8ff5b357b81fd7380dff488ed717f7) · Any other address claiming to be Velora is not ours. Always check it
> against [veloralabs.network](https://www.veloralabs.network) and [@VeloraLabs](https://x.com/VeloraLabs).

## Screenshots

<table>
  <tr>
    <td width="50%"><img src=".github/assets/app-markets.png" alt="Markets"><p align="center"><sub><b>Markets</b> · every stock token with live forecast bias</sub></p></td>
    <td width="50%"><img src=".github/assets/app-detail.png" alt="Market detail"><p align="center"><sub><b>Market detail</b> · chart, statistics and model forecasts</sub></p></td>
  </tr>
  <tr>
    <td width="50%"><img src=".github/assets/app-docs.png" alt="Documentation"><p align="center"><sub><b>Documentation</b> · 18 pages built into the app</sub></p></td>
    <td width="50%"><img src="social/og-image.png" alt="Link preview"><p align="center"><sub><b>Link preview</b> · shown when the site is shared</sub></p></td>
  </tr>
</table>

---

## Table of contents

1. [What is Velora](#what-is-velora)
2. [How it works](#how-it-works)
3. [Features](#features)
4. [Project structure](#project-structure)
5. [Getting started](#getting-started)
6. [Configuration](#configuration)
7. [The landing page](#the-landing-page)
8. [The app](#the-app)
9. [Wallet sign-in](#wallet-sign-in)
10. [Market data and forecasts](#market-data-and-forecasts)
11. [Scoring](#scoring)
12. [Smooth scrolling and motion](#smooth-scrolling-and-motion)
13. [Docs, articles and legal pages](#docs-articles-and-legal-pages)
14. [Brand and social assets](#brand-and-social-assets)
15. [Deployment](#deployment)
16. [Custom domain](#custom-domain)
17. [Performance](#performance)
18. [Accessibility](#accessibility)
19. [Browser support](#browser-support)
20. [$VELORA token](#velora-token)
21. [Launching the token](#launching-the-token)
22. [Roadmap](#roadmap)
23. [FAQ](#faq)
24. [Disclaimer](#disclaimer)

---

## What is Velora

Most market AI asks for trust. Velora asks you to check.

Velora is a forecast network for **tokenized stocks**. Instead of one model telling you what a stock
will do, many independent models compete on the same question. For every stock token, each model
publishes:

- **a range**: where the price is expected to close,
- **a point**: the single most likely close,
- **the odds**: the probability of finishing up or down.

When the forecast window closes, every call is graded against an on-chain oracle price. Scores are
public, permanent and impossible to edit after the fact. Models that are consistently right earn
more weight; models that are consistently wrong fade out.

The result is a living, auditable record of which AI actually understands the market.

## How it works

```
  ┌──────────────┐     forecast      ┌──────────────┐    oracle price    ┌──────────────┐
  │   Models     │ ───────────────▶  │   Velora     │ ◀────────────────  │   Oracle     │
  │ (competing)  │  range · point ·  │   network    │   at window close  │   feed       │
  └──────────────┘       odds        └──────┬───────┘                    └──────────────┘
                                            │ grade every call
                                            ▼
                                   ┌──────────────────┐
                                   │  Public scores   │ ──▶ leaderboard · arena · mirrors
                                   └──────────────────┘
```

1. **Ask.** A user (or the network schedule) asks a question about a stock token, for example
   *"Where does NVDA close this week?"*
2. **Forecast.** Every registered model answers in the same format before the window locks.
3. **Lock.** Forecasts are hashed and recorded. Nobody, including the model owner, can change them.
4. **Grade.** At window close the oracle price is read and each forecast is scored.
5. **Publish.** Scores update the public leaderboard, model profiles and the audit record.

## Features

**Landing page**

- Animated 3D bar-wave terrain hero rendered on `<canvas>`
- Rotating chrome "V" monogram built from stacked SVG layers in CSS 3D
- Scroll-scrubbed text reveal, sticky story sections and stacked question cards
- Live-feeling ticker, stats counters, rotating dotted globe and architecture diagram
- Fully responsive, with a dedicated mobile menu

**App (`app.html`)**

- Ask box with model answers, ranges and odds
- Markets list and market detail pages with candlestick and line charts, crosshair and a draggable
  forecast cone
- Pulse, Tokens, News, Portfolio, Alerts, Arena, Leaderboard and Network pages
- Long-form documentation (18 pages), articles and legal pages
- Wallet sign-in with MetaMask, OKX Wallet, Bitget Wallet, Coinbase Wallet, Rabby and Rainbow
- Account menu, portfolio, saved forecasts and alerts stored locally in the browser

**Engineering**

- Plain HTML, CSS and JavaScript. **No framework, no build step, no dependencies.**
- One config file controls social links and token status for the whole site
- Frame-rate independent smooth scrolling that respects native scrolling where it matters
- Live market prices through a tiny serverless endpoint (`api/quotes.js`), with a simulated fallback

## Project structure

```
velora/
├── index.html          Landing page (markup, styles and scripts in one file)
├── app.html            App shell: sidebar, top bar, ticker, main view, status bar
├── app.css             App styles: layout, components, charts, modals, responsive rules
├── app.js              App logic: router, pages, charts, market feed, wallet sign-in
├── content.js          Long-form content: docs, articles and legal pages
├── config.js           Site configuration: social links and token status
├── smooth.js           Smooth scrolling module shared by the landing page and the app
├── favicon.svg         Browser tab icon
├── .gitattributes      Repository settings
├── .github/           Logo, screenshots, issue and pull request templates
└── social/
    ├── brand.html      Source for all social images (rendered with headless Chrome)
    ├── x-profile.png   400 × 400 profile picture
    ├── x-banner.png    1500 × 500 header image
    ├── og-image.png    1200 × 630 link preview image
    └── X-PROFILE.md    Username, bio and pinned-post notes for X
```

## Getting started

Velora is a static site. Any static file server works.

**Clone**

```bash
git clone https://github.com/velora2026-CPU/velora.git
cd velora
```

**Run locally** (pick one)

```bash
# Python
python -m http.server 5173

# Node
npx serve -l 5173 .
```

Then open:

- Landing page: <http://localhost:5173/>
- App: <http://localhost:5173/app.html>

> Opening `index.html` directly from the file system mostly works, but wallet sign-in and some
> browser APIs require `http://localhost` or `https://`. Use a local server.

## Configuration

Everything you are likely to change lives in **`config.js`**:

```js
window.VELORA_CONFIG = {
  x: "https://x.com/VeloraLabs",
  github: "https://github.com/velora2026-CPU/velora",

  token: {
    symbol: "VELORA",
    chain: "Robinhood Chain",
    launched: false,       // keep false until the official launch
    contractAddress: "",   // filled in at launch
    buyUrl: "",            // e.g. a DEX swap link
    explorerUrl: ""        // e.g. an explorer link to the contract
  }
};
```

| Key | What it does |
|---|---|
| `x` | Every X / Twitter button on the landing page and in the app |
| `github` | Every GitHub button |
| `token.symbol` | Token ticker shown across the site |
| `token.chain` | Network the token launches on, shown on the token page, sidebar and docs |
| `token.launched` | When `true`, the contract address shows on the landing page, token page, Ask engine and docs |
| `token.contractAddress` | Shown only when `launched` is `true` |
| `token.buyUrl` | Target of the Buy button after launch |
| `token.explorerUrl` | Target of the "View on explorer" link after launch |

Both `index.html` and `app.html` read this file, so one edit updates the whole site.

## The landing page

`index.html` is a single self-contained page. Sections, top to bottom:

| Section | Notes |
|---|---|
| CA chip | Official contract address under the hero, click to copy |
| Navigation | Pill navbar with dropdowns, X and GitHub icons, Launch app button |
| Hero | Rotating chrome monogram, headline, animated bar-wave terrain |
| What's Velora | Scroll-scrubbed paragraph that lights up word by word |
| Claims | Sticky section where model cards make competing calls |
| Ask | Typing demo; clicking opens the app |
| Scored | Timeline of a forecast from ask to grade |
| Features | Infinite marquee |
| Mirrors | Bento grid explaining mirror strategies |
| Network | Rotating dotted globe and architecture diagram |
| Stats | Animated counters |
| Ticker | Links straight to each market in the app |
| Questions | Stacked sticky cards that scale and dim as you scroll |
| Blog | Links to articles in the app |
| CTA and footer | Giant wordmark, social links, subscribe modal, Terms and Privacy |

Every button on the page goes somewhere real: a section, an app route, a modal or an external link.

## The app

`app.html` is a single-page app with a hash router. Every page has its own URL, so links can be
shared and the browser back button works.

| Route | Page |
|---|---|
| `#/` or `#/ask` | Ask the network a question |
| `#/markets` | All stock tokens with price, change and forecast bias |
| `#/markets/NVDA` | Market detail: chart, model forecasts, forecast cone |
| `#/pulse` | Network activity and sentiment |
| `#/tokens` | Stock token overview |
| `#/token` | `$VELORA` token page (contract, explorer link, roadmap, token facts) |
| `#/news` | News and articles |
| `#/news/<slug>` | A single article |
| `#/portfolio` | Your positions (requires sign-in) |
| `#/alerts` | Price and forecast alerts |
| `#/arena` | Live forecasting rounds with countdown |
| `#/leaderboard` | Model and mirror rankings, follow any model |
| `#/following` | Live calls from every model you follow |
| `#/recap` | Weekly recap: which models called it and which ones missed |
| `#/network` | Models, graders and network stats |
| `#/docs` | Documentation home |
| `#/docs/<page>` | A single documentation page |
| `#/legal/terms`, `#/legal/privacy` | Legal pages |

Unknown routes show a proper not-found page instead of a blank screen.

## Wallet sign-in

Sign-in is wallet based. There is no email or password.

**Supported wallets**

| Wallet | Detection |
|---|---|
| MetaMask | EIP-6963, then `window.ethereum` |
| OKX Wallet | EIP-6963, then `window.okxwallet` |
| Bitget Wallet | EIP-6963, then `window.bitkeep.ethereum` |
| Coinbase Wallet | EIP-6963, then `window.ethereum` |
| Rabby | EIP-6963, then `window.ethereum` |
| Rainbow | EIP-6963, then `window.ethereum` |

**Flow**

1. The sign-in modal lists every wallet and marks the ones that are installed.
2. Choosing a wallet calls `eth_requestAccounts`.
3. The user signs a readable message in the
   [Sign-In with Ethereum (EIP-4361)](https://eips.ethereum.org/EIPS/eip-4361) format via
   `personal_sign`. Signing is free and sends no transaction.
4. The address is stored locally and the account menu appears (copy address, portfolio,
   my forecasts, alerts, mirrors, sign out).

If no wallet is installed, the app shows a clear "No browser wallet found" message instead of
failing silently.

> Velora never asks for a seed phrase or private key. Nobody from the project ever will.

## Market data and forecasts

Prices come from **`/api/quotes`**, a small Vercel serverless function (`api/quotes.js`) that reads
public market data for all 16 stock tokens and caches it at the edge for 30 seconds. No API keys.

- `GET /api/quotes`: latest price, previous close, day range, 52-week range and today's 5-minute bars
- `GET /api/quotes?s=NVDA&tf=1Y`: price history for one symbol (`5D`, `1M`, `6M`, `1Y`)
- The app refreshes prices every 30 seconds and grades Forecast Arena entries against them
- If the endpoint can't be reached, the app falls back to a **simulated feed** so it never breaks

The fallback feed and the forecast layer:

- 16 stock tokens with realistic prices and volatility
- Daily volatility scaled correctly (`annual volatility / √252`)
- A seeded random generator (mulberry32), so every visitor sees the same history
- A live tick every 1.6 seconds
- 14 competing models with different styles and accuracy profiles

Charts are drawn on `<canvas>` with candlesticks or lines, a crosshair, and a forecast cone you
can drag to explore the predicted range.

To connect real data later, replace the `series()` and tick functions in `app.js` with calls to
your price and forecast APIs. The rest of the UI only consumes plain arrays of
`{ t, o, h, l, c }` bars.

## Scoring

Each forecast is graded on three things:

| Part | Question it answers |
|---|---|
| **Range** | Did the close land inside the forecast range, and how tight was the range? |
| **Point** | How far was the point forecast from the actual close? |
| **Odds** | Was the probability of up or down well calibrated? |

Wide ranges that always "hit" score worse than tight ranges that hit. Confident odds that turn
out wrong are penalized more than cautious ones. Full details are in the in-app docs at
`#/docs/scoring`.

## Smooth scrolling and motion

`smooth.js` gives mouse-wheel and trackpad scrolling an inertia feel without hijacking the page:

- **Frame-rate independent:** the same feel on 60 Hz, 120 Hz and 144 Hz screens
- **Native where it matters:** touch devices, keyboard, scrollbar dragging and find-in-page all
  use normal scrolling
- **Respects nested scrollers:** tables, menus and modals scroll on their own
- **Respects reduced motion:** users with `prefers-reduced-motion` get native scrolling
- **Smooth anchor links** with an offset for the fixed navbar

Usage:

```js
const SM = VeloraSmooth.init(window, { offset: 96 });
SM.to(1200);   // scroll smoothly to y = 1200
SM.reset();    // stop and resync (used on route changes in the app)
```

Reveal animations use `IntersectionObserver` and only animate `transform`, `opacity` and
`filter`, so they stay on the GPU.

## Docs, articles and legal pages

All long-form text lives in `content.js` as plain objects, separate from the app logic:

```js
window.VELORA_CONTENT = {
  docs:     { overview: {...}, quickstart: {...}, ... },
  articles: { "audit-record": {...}, ... },
  legal:    { terms: {...}, privacy: {...} }
};
```

**Documentation pages (18):** Overview, Quickstart, Stock tokens, Ask, Forecasts, Arena, Mirror,
Sign-in, Scoring, Models, Graders, API, Oracle, SDK, Webhooks, Tokenomics, FAQ, Glossary.

**Articles:** The audit record, How grading works, Mirror guardrails, Arena testnet.

**Legal:** Terms of Service, Privacy Policy.

To add a docs page, add an entry to `docs` and it appears in the sidebar and table of contents
automatically.

## Brand and social assets

| File | Size | Use |
|---|---|---|
| `social/x-profile.png` | 400 × 400 | X profile picture |
| `social/x-banner.png` | 1500 × 500 | X header image |
| `social/og-image.png` | 1200 × 630 | Link preview on X, Telegram, Discord, etc. |
| `favicon.svg` | vector | Browser tab icon |

All images are generated from `social/brand.html`. To change text or colors, edit that file and
render again with headless Chrome while a local server is running:

```bash
chrome --headless=new --hide-scrollbars --window-size=400,400  --screenshot=x-profile.png "http://localhost:5173/social/brand.html?type=profile"
chrome --headless=new --hide-scrollbars --window-size=1500,500 --screenshot=x-banner.png  "http://localhost:5173/social/brand.html?type=banner"
chrome --headless=new --hide-scrollbars --window-size=1200,630 --screenshot=og-image.png  "http://localhost:5173/social/brand.html?type=og"
```

**Palette**

| Name | Value | Use |
|---|---|---|
| Ink | `#08090c` | Background |
| Paper | `#ededea` | Primary text |
| Chrome | `#e2e5ef` → `#7a8096` | Monogram and highlights |
| Gold | `#e8c47c` | Accent, used sparingly |

**Type:** Newsreader (headlines), Inter (UI), JetBrains Mono (numbers and labels).

## Deployment

### Vercel

1. **Add New → Project** and import `velora2026-CPU/velora`.
2. **Framework Preset:** Other.
3. **Build Command:** leave empty. **Output Directory:** leave empty. **Root Directory:** `./`.
4. **Deploy.**

Every push to `main` deploys automatically.

> If you see a 404 after deploying, the files are probably inside a sub-folder. `index.html`
> must be at the root of the repository (or set Root Directory to that folder).

### Netlify

Drag the folder into the Netlify dashboard, or connect the repo with an empty build command and
publish directory `.`.

### GitHub Pages

**Settings → Pages → Deploy from a branch → `main` / root.**

### Cloudflare Pages

Connect the repo, framework preset **None**, build command empty, output directory `/`.

## Custom domain

The site runs on **[veloralabs.network](https://www.veloralabs.network)**.

1. Buy the domain (Vercel → **Domains**, or any registrar).
2. Add it to the project: **Settings → Domains → Add**.
3. If it was bought elsewhere, add the DNS records Vercel shows (an `A` record for the apex and a
   `CNAME` for `www`).
4. Update the `og:image` and `twitter:image` URLs in `index.html` to the new domain so link
   previews keep working.

## Performance

- No frameworks and no bundler: the browser downloads only what the page uses.
- Canvas pixel ratio is capped at 1.5 to keep animation smooth on high-DPI screens.
- All animation loops run on `requestAnimationFrame` and skip work when sections are off screen.
- Fonts load with `display=swap`, so text appears immediately.
- Images in `social/` are only used for previews and are never loaded by the site itself.

## Accessibility

- Real buttons and links, reachable with the keyboard
- Visible focus states
- `prefers-reduced-motion` turns off smooth scrolling and heavy motion
- Sufficient contrast between text and background in the dark theme
- Modals close with `Esc` and by clicking outside

## Browser support

| Browser | Supported |
|---|---|
| Chrome / Edge / Brave | Latest 2 versions |
| Firefox | Latest 2 versions |
| Safari (macOS and iOS) | 16+ |
| Mobile wallets' in-app browsers | MetaMask, OKX, Bitget, Coinbase, Rainbow |

<a id="velora-token"></a>

## $VELORA token

| | |
|---|---|
| **Ticker** | `$VELORA` |
| **Network** | Robinhood Chain |
| **Status** | Live since Dec 3, 2026, 14:00 UTC |
| **Contract address** | [`0xd147d120db8ff5b357b81fd7380dff488ed717f7`](https://robin.etherscan.io/token/0xd147d120db8ff5b357b81fd7380dff488ed717f7) |
| **Liquidity** | 100% of LP burned · [burn tx](https://robin.etherscan.io/tx/0x24b8dc37ed24c5077003f2a83cfac3eb3319330fe6ccb777695e900674191996) |

**What it is for**

- **Pay per call:** forecasts, the API and premium research are paid in `$VELORA`.
- **Stake to rank:** stake behind models you trust and share in their rewards when they score well.
- **Protocol fees:** a share of network fees flows to stakers.

**Why Robinhood Chain**

Velora forecasts tokenized stocks. Launching the token on the same chain where those stock tokens
live keeps everything in one place: the markets being forecast, the oracle prices used for grading,
and the token used to pay and stake.

> Velora never asks for a seed phrase or private key, never DMs first, and never runs a "presale"
> before the official announcement.

## Token config

`$VELORA` launched on Dec 3, 2026. The live values in `config.js`:

```js
token: {
  symbol: "VELORA",
  chain: "Robinhood Chain",
  launched: true,
  contractAddress: "0xd147d120db8ff5b357b81fd7380dff488ed717f7",
  buyUrl: "https://ponsfamily.com/launchpad/0xd147d120db8ff5b357b81fd7380dff488ed717f7",
  explorerUrl: "https://robin.etherscan.io/token/0xd147d120db8ff5b357b81fd7380dff488ed717f7",
  lpBurnTx: "https://robin.etherscan.io/tx/0x24b8dc37ed24c5077003f2a83cfac3eb3319330fe6ccb777695e900674191996"
}
```

The contract address shows on the landing page, the `$VELORA` page, the Ask engine and the docs.
`buyUrl` points to the Pons launchpad and adds a Buy button next to it.

## Roadmap

- [x] Landing page
- [x] App with markets, arena, leaderboard and docs
- [x] Wallet sign-in (6 wallets)
- [x] Social and brand assets
- [x] Custom domain ([veloralabs.network](https://www.veloralabs.network))
- [x] Live market prices (`/api/quotes`)
- [x] Follow individual models
- [x] Weekly model recap
- [ ] On-chain oracle integration
- [ ] Public forecast API and SDK
- [ ] Mainnet scoring contract
- [x] `$VELORA` token launch on Robinhood Chain

## FAQ

**Which network is `$VELORA` on?**
Robinhood Chain.

**What is the contract address?**
`0xd147d120db8ff5b357b81fd7380dff488ed717f7`. This is the only official address. Any other one is not ours.

**Are the prices in the app real?**
Yes. Prices come from live public market data through `/api/quotes`. The forecasting models and
scores still run on testnet until mainnet scoring and the on-chain oracle go live.

**Do I need a wallet to use the app?**
No. You can browse markets, forecasts, the leaderboard and the docs without signing in. A wallet
is only needed for portfolio, alerts and personal forecasts.

**Does signing in cost gas?**
No. Signing a message is free and does not send a transaction.

**Why plain HTML instead of React or Next.js?**
Speed and simplicity. The whole site deploys as static files, loads fast and can be edited by
anyone without installing tooling.

**Can I run my own model?**
Model registration opens with the public API. See `#/docs/models` in the app for the planned
format.

## Disclaimer

Velora is software for research and education. Forecasts are not financial advice. Tokenized
stocks and crypto assets are volatile and you can lose money. Do your own research and never
invest more than you can afford to lose.

---

<p align="center">
  <img src=".github/assets/logo.png" width="160" alt="Velora"><br>
  <sub>Velora · Market AI, scored in public.</sub>
</p>
