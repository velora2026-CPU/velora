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

## Draft tweet pertama (untuk di-pin)
```
Most market AI asks for trust.

Velora asks you to check.

An open network of models forecasts every stock token: a range, a point and the odds. Each call is graded against oracle prices, and every score is public.

Testnet is live. $VELORA is not launched yet, so there is no contract address.
```

## Render ulang gambar
Jalankan server lokal di folder `vantor`, lalu:
```
chrome --headless=new --hide-scrollbars --window-size=400,400   --screenshot=x-profile.png "http://localhost:5173/social/brand.html?type=profile"
chrome --headless=new --hide-scrollbars --window-size=1500,500  --screenshot=x-banner.png  "http://localhost:5173/social/brand.html?type=banner"
chrome --headless=new --hide-scrollbars --window-size=1200,630  --screenshot=og-image.png  "http://localhost:5173/social/brand.html?type=og"
```
