/* ============================================================
   VELORA — site configuration
   Ubah nilai di sini; landing page (index.html) dan app (app.html)
   sama-sama membaca file ini.
   ============================================================ */
window.VELORA_CONFIG = {
  // Link sosial — ganti dengan akun asli kamu
  x: "https://x.com/VeloraLabs",
  github: "https://github.com/velora2026-CPU/velora",

  // Status token. Selama launched=false, TIDAK ADA contract address
  // yang ditampilkan di mana pun, dan tombol Buy berubah jadi "Get notified".
  token: {
    symbol: "VELORA",
    chain: "Robinhood Chain", // network the token will launch on
    launched: false,
    contractAddress: "",   // isi setelah token launch
    buyUrl: "",            // contoh: link DEX swap
    explorerUrl: ""        // contoh: link explorer ke contract
  }
};
