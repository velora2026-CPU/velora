/* ============================================================
   VELORA — site configuration
   Ubah nilai di sini; landing page (index.html) dan app (app.html)
   sama-sama membaca file ini.
   ============================================================ */
window.VELORA_CONFIG = {
  // Link sosial — ganti dengan akun asli kamu
  x: "https://x.com/VeloraLabs",
  github: "https://github.com/velora2026-CPU/velora",

  // Status token. Selama launched=false, TIDAK ADA contract address yang ditampilkan.
  // Isi contractAddress + set launched:true saat CA di Elysium sudah resmi.
  token: {
    symbol: "VELORA",
    chain: "Elysium", // network the token launches on
    launched: false,
    contractAddress: "",
    buyUrl: "",
    explorerUrl: "",
    lpBurnTx: ""
  }
};
