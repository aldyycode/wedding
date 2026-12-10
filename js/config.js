// ================================================
// KONFIGURASI WEBSITE UNDANGAN
// Edit bagian ini untuk mengubah data pernikahan
// ================================================
window.WEDDING_CONFIG = {
  // Data Pernikahan
  groom: "Raka Pratama Wijaya",
  bride: "Sinta Ayu Lestari",
  eventDate: "2026-12-21T08:00:00+07:00", // ISO format, zona waktu Jakarta

  // Google Calendar
  calendar: {
    akad: {
      title: "Akad Nikah Raka & Sinta",
      location: "Masjid Al-Ikhlas, Jl. Merdeka No. 123, Jakarta Pusat",
      start: "20261221T010000Z", // UTC (08:00 WIB = 01:00 UTC)
      end: "20261221T030000Z",
    },
    resepsi: {
      title: "Resepsi Raka & Sinta",
      location: "Gedung Graha Wisata, Jl. Sudirman Kav. 5, Jakarta Selatan",
      start: "20261221T040000Z",
      end: "20261221T080000Z",
    },
  },

  // Supabase (opsional)
  supabase: {
    url: "", // isi jika pakai Supabase
    anonKey: "", // isi jika pakai Supabase
  },
};
