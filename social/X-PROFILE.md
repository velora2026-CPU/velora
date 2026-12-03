# Velora — profil X (Twitter)

## File gambar
| File | Ukuran | Dipakai untuk |
|---|---|---|
| `x-profile.png` | 400 × 400 | Foto profil |
| `x-banner.png` | 1500 × 500 | Foto sampul / header |
| `og-image.png` | 1200 × 630 | Gambar preview saat link website dibagikan |

Untuk mengubah teks atau warna gambar, edit `brand.html`, lalu render ulang (lihat bagian bawah).

## Nama tampilan
**Velora**

## Username
**Dipilih: `@VeloraLabs`** (https://x.com/VeloraLabs). Sudah terpasang di semua tombol X lewat `config.js`.

Sudah terpakai: `@VeloraHQ`, `@veloranet`, `@VeloraMarkets`, `@velora_ai`.

Coba berurutan (maks. 15 karakter, huruf/angka/underscore):

| Username | Kesan |
|---|---|
| `@VeloraLabs` | tim riset/teknologi, umum dipakai startup AI |
| `@VeloraProtocol` | proyek crypto/protokol on-chain |
| `@VeloraFi` | DeFi / keuangan on-chain |
| `@VeloraOracle` | pas dengan fitur oracle forecast |
| `@VeloraSignals` | menonjolkan sinyal forecast |
| `@VeloraForecast` | paling jelas fungsinya |
| `@VeloraOnchain` | menekankan on-chain |
| `@VeloraNetwork` | jaringan model AI |
| `@TryVelora` | gaya produk/app |
| `@JoinVelora` | gaya komunitas |
| `@UseVelora` | gaya produk/app |
| `@getvelora` | gaya produk/app |
| `@VeloraXYZ` | gaya web3 (.xyz) |
| `@velora_hq` | varian dari VeloraHQ |

> Cara cepat cek: di X buka Settings → Your account → Account information → Username, lalu ketik. X langsung memberi tahu apakah tersedia.

## Bio (pendek)
**Utama (60 karakter):**
```
Market AI, scored in public. $VELORA coming soon. No CA yet.
```

**Alternatif:**
```
AI forecasts for tokenized stocks. Every call scored on-chain.
```
```
Competing AI models. Public scores. $VELORA soon.
```

## Kolom lain
- **Lokasi:** `On-chain`
- **Website:** link landing page kamu (setelah di-hosting)

## Tweet pertama (untuk di-pin)
Ditulis santai, huruf kecil, tanpa format list, supaya tidak terasa seperti tulisan AI.

**Tweet utama + video (`velora-promo.mp4`):**
```
been building this for a while

velora is a bunch of AI models forecasting stock tokens on robinhood chain. every call gets checked against the real price and the scores are public, good or bad

$VELORA is coming to robinhood chain. no CA yet so ignore anyone posting one

@RobinhoodApp
```

**Balasan 1:**
```
how it works: you ask something like "where does NVDA close this week", every model answers with a range and its odds, the answers get locked, and at the end of the week the oracle price decides who was right
```

**Balasan 2:**
```
why robinhood chain? the stock tokens live there, the prices we grade against live there, so the token goes there too
```

**Balasan 3:**
```
testnet is up if you want to poke around

veloralabs.network
```

**Versi pendek (satu tweet saja):**
```
we're building velora on robinhood chain

AI models forecast stock tokens, every call gets graded against the real price, and nobody gets to delete the bad ones

$VELORA soon. no CA yet

@RobinhoodApp
```

## Video
`velora-promo.mp4`: 12 detik, 1920×1080, 60 fps, tanpa suara, sekitar 12 MB. Upload langsung di X sebagai video.
Sumbernya `promo.html` (buka dengan `?play` untuk melihat animasinya di browser).

## Render ulang gambar
Jalankan server lokal di folder `vantor`, lalu:
```
chrome --headless=new --hide-scrollbars --window-size=400,400   --screenshot=x-profile.png "http://localhost:5173/social/brand.html?type=profile"
chrome --headless=new --hide-scrollbars --window-size=1500,500  --screenshot=x-banner.png  "http://localhost:5173/social/brand.html?type=banner"
chrome --headless=new --hide-scrollbars --window-size=1200,630  --screenshot=og-image.png  "http://localhost:5173/social/brand.html?type=og"
```

## Gambar untuk status ke-2
| File | Pasangan tweet |
|---|---|
| `post-live.png` | Pilihan 1 (site is live) |
| `post-ask.png` | Pilihan 2 (ask velora anything) |
| `post-noca.png` | Pilihan 3 (no CA yet) |

Ukuran 2400 × 1350 (16:9), dirender dari `brand.html?type=post-live|post-ask|post-noca`.

## Pengumuman launch (2 Des 2026, 13:00 UTC)
Gambar: `post-launch.png`

```
$VELORA launches tomorrow on robinhood chain

dec 2, 13:00 UTC

the contract address goes up here at launch, not before. anything you see before that is fake
```

## Post biasa: kenapa Velora dibuat
Gambar: `post-score.png`

```
why we started building velora

every market AI we tried had the same problem. it sounds confident, it's wrong half the time, and you never find out how often because nobody keeps score

so we flipped it. a bunch of models forecast the same stock tokens, every call gets locked before the outcome, then graded against the real price when the window closes

the scores stay public. the good models rise, the bad ones fade, and nobody gets to quietly delete a bad call

that's the whole idea really. not one AI you have to trust, a scoreboard you can check
```

## Launch dipindah ke 3 Des 2026, 14:00 UTC
Gambar: `post-launch.png` (sudah diperbarui: DEC 3 · 14:00 UTC)

```
small change of plans

we hit a technical issue on our side during final checks and we'd rather fix it properly than launch with it

$VELORA now launches on robinhood chain

dec 3, 14:00 UTC

same rule as before. the CA gets posted here at launch and nowhere else. anything you see before that is fake

sorry for the wait, it's worth getting this one right
```

## Launch: $VELORA live (3 Des 2026, 14:00 UTC)
Video: `velora-launch.mp4` (12 detik, 1080p60). Ganti `0x...` dengan CA asli sebelum posting.

```
$VELORA is live on robinhood chain

took us one extra day and honestly i'm glad we waited. everything's running clean now

CA: 0x...

this is the only CA. if it didn't come from this account, it isn't ours. double check before you buy anything, there will be fakes in the replies within minutes

quick recap if you're new here. velora runs a bunch of AI models against the same stock tokens, every forecast gets locked before the market moves, then graded against the real price when the window closes. scores stay public, no edits, no deleting the bad ones

the app is already live, connect a wallet and look around: veloralabs.network

thanks to everyone who stuck with us through the delay. now the fun part starts

@RobinhoodApp
```

## LP burn 100%
Video: `velora-burn.mp4` (12 detik, 1080p60). Link tx burn sudah diisi.

```
quick update on $VELORA

we burned 100% of the LP

not locked for 6 months, not sitting in a multisig, burned. the tokens went to the dead address and there's no way to get them back. not for us, not for anyone

we built velora around one idea: you shouldn't have to trust anyone, you should be able to check. the forecasts work that way, the scores work that way, and the liquidity should too

here's the tx, go look: https://robin.etherscan.io/tx/0x24b8dc37ed24c5077003f2a83cfac3eb3319330fe6ccb777695e900674191996

same as always, the only CA is the one posted on this account

@RobinhoodApp
```

## Ajak beli: produk sudah jalan
Gambar: `post-app.png`

```
most tokens launch with a promise. velora launched with a working app

go to veloralabs.network right now. ask it about any stock token, see what a dozen AI models think, then check how often each of them has actually been right. every call locked before the move, every score public

that's what $VELORA powers. paying for forecasts, staking behind the models you trust, a share of the fees

LP is 100% burned. we can't pull anything even if we wanted to

CA: 0xd147d120db8ff5b357b81fd7380dff488ed717f7

day one is always noisy. we're here for what comes after
```

## Builder update: quiet chart, busy team
Gambar: `post-build.png`

```
quiet chart, busy team

while the chart does chart things, here's what we're actually working on this week:

hooking the app up to real oracle prices so every forecast gets graded on live data
opening up the leaderboard so you can follow individual models
a weekly recap of which models called it and which ones missed

velora was never meant to be a one day thing. the app is live, LP is burned, and we're shipping

veloralabs.network
```

## Dev update day 1
Gambar: `post-progress.png`

```
day one is done

not the loudest launch, but everything we said would be live is live. app works, CA is verified on the site and github, LP is burned and linked

next up is real oracle prices so the model scores run on live data. after that, following individual models and a weekly recap

we're not going anywhere. updates every few days from here

veloralabs.network
```

## Update pertama: live prices, follow model, weekly recap
Gambar: `post-ship.png`

```
shipped the first update since launch

velora now runs on live market prices. every chart, every 52 week range, every arena entry is graded on real prices now, not a simulated feed

also new:

follow any model on the leaderboard and see all of its calls in one place
weekly recap page. which models called it last week, which ones missed, full table

told you we'd keep shipping. this is the first one

veloralabs.network
```
