/* ============================================================
   VELORA — site configuration
   Ubah nilai di sini; landing page (index.html) dan app (app.html)
   sama-sama membaca file ini.
   ============================================================ */
window.VELORA_CONFIG = {
  // Link sosial — ganti dengan akun asli kamu
  x: "https://x.com/VeloraLabs",
  github: "https://github.com/velora2026-CPU/velora",

  // Status token. $VELORA launch 3 Des 2026 di Robinhood Chain.
  // Contract address di bawah tampil di landing, halaman $VELORA, dan docs.
  token: {
    symbol: "VELORA",
    chain: "Robinhood Chain", // network the token is live on
    launched: true,
    contractAddress: "0xd147d120db8ff5b357b81fd7380dff488ed717f7",
    buyUrl: "https://ponsfamily.com/launchpad/0xd147d120db8ff5b357b81fd7380dff488ed717f7",
    explorerUrl: "https://robinhoodchain.blockscout.com/token/0xd147d120db8ff5b357b81fd7380dff488ed717f7"
  }
};
