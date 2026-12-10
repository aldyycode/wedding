// ================================================
// PERSONALISASI NAMA TAMU DARI URL PARAMETER
// Contoh: ?to=Budi+Santoso
// ================================================
(function () {
  const params = new URLSearchParams(window.location.search);
  const raw = params.get("to");
  const guestNameEl = document.getElementById("guestName");
  if (!guestNameEl) return;

  if (raw) {
    // decodeURIComponent sudah otomatis oleh URLSearchParams, tapi '+' jadi spasi aman
    const name = decodeURIComponent(raw.replace(/\+/g, " ")).trim();
    guestNameEl.textContent = name;
    // Simpan untuk pre-fill form RSVP
    window.__GUEST_NAME__ = name;
  } else {
    guestNameEl.textContent = "Tamu Undangan";
  }
})();
