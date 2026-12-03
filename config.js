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
    explorerUrl: "https://robin.etherscan.io/token/0xd147d120db8ff5b357b81fd7380dff488ed717f7",
    lpBurnTx: "https://robin.etherscan.io/tx/0x24b8dc37ed24c5077003f2a83cfac3eb3319330fe6ccb777695e900674191996"   // bukti LP 100% burn
  }
};
