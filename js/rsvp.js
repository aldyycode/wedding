// ================================================
// RSVP + UCAPAN (LocalStorage + optional Supabase)
// ================================================
(function () {
  const STORAGE_KEY = "wedding_rsvp_v1";
  const form = document.getElementById("rsvpForm");
  const list = document.getElementById("wishList");
  if (!form || !list) return;

  // Dummy data awal
  const DUMMY = [
    {
      name: "Andi & Keluarga",
      attendance: "hadir",
      guests: 3,
      message: "Selamat menempuh hidup baru! Barakallahu lakuma.",
      date: "2026-11-01",
    },
    {
      name: "Dewi Lestari",
      attendance: "hadir",
      guests: 1,
      message: "Congrats! Semoga langgeng sampai kakek nenek. 💕",
      date: "2026-11-02",
    },
    {
      name: "Budi Santoso",
      attendance: "ragu",
      guests: 2,
      message: "Semoga saya bisa hadir ya.",
      date: "2026-11-03",
    },
  ];

  function loadData() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(DUMMY));
        return [...DUMMY];
      }
      return JSON.parse(raw);
    } catch {
      return [...DUMMY];
    }
  }
  function saveData(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  function render() {
    const data = loadData().slice().reverse();
    list.innerHTML =
      data
        .map((w) => {
          const badge =
            {
              hadir:
                '<span class="text-[10px] bg-green-500/20 text-green-700 dark:text-green-400 px-2 py-0.5 rounded-full">Hadir</span>',
              tidak:
                '<span class="text-[10px] bg-red-500/20 text-red-700 dark:text-red-400 px-2 py-0.5 rounded-full">Tidak Hadir</span>',
              ragu: '<span class="text-[10px] bg-yellow-500/20 text-yellow-700 dark:text-yellow-400 px-2 py-0.5 rounded-full">Masih Ragu</span>',
            }[w.attendance] || "";
          return `
        <div class="bg-white dark:bg-dark-card p-4 rounded-xl shadow-sm border border-sage/10">
          <div class="flex items-center justify-between mb-1">
            <p class="font-medium text-sm text-sage dark:text-gold">${escapeHtml(w.name)}</p>
            ${badge}
          </div>
          <p class="text-xs text-charcoal/50 dark:text-gray-500 mb-2">${w.guests} orang • ${w.date || ""}</p>
          <p class="text-sm text-charcoal/80 dark:text-gray-300">${escapeHtml(w.message || "")}</p>
        </div>`;
        })
        .join("") ||
      '<p class="text-center text-sm text-charcoal/50">Belum ada ucapan. Jadilah yang pertama!</p>';
  }

  function escapeHtml(s) {
    return String(s).replace(
      /[&<>"']/g,
      (c) =>
        ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"})[
          c
        ],
    );
  }

  // Pre-fill nama jika ada dari URL ?to=
  if (window.__GUEST_NAME__) {
    document.getElementById("rsvpName").value = window.__GUEST_NAME__;
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const entry = {
      name: document.getElementById("rsvpName").value.trim(),
      attendance: document.getElementById("rsvpAttendance").value,
      guests: parseInt(document.getElementById("rsvpGuests").value) || 1,
      message: document.getElementById("rsvpMessage").value.trim(),
      date: new Date().toISOString().slice(0, 10),
    };
    if (!entry.name || !entry.attendance) return;

    // Simpan ke LocalStorage (selalu, sebagai fallback)
    const data = loadData();
    data.push(entry);
    saveData(data);
    render();
    form.reset();
    if (window.__GUEST_NAME__)
      document.getElementById("rsvpName").value = window.__GUEST_NAME__;
    if (window.showToast) window.showToast("Ucapan berhasil dikirim!");

    // Optional: kirim ke Supabase jika dikonfigurasi
    const cfg = window.WEDDING_CONFIG?.supabase;
    if (cfg && cfg.url && cfg.anonKey) {
      try {
        await fetch(`${cfg.url}/rest/v1/rsvp`, {
          method: "POST",
          headers: {
            apikey: cfg.anonKey,
            Authorization: `Bearer ${cfg.anonKey}`,
            "Content-Type": "application/json",
            Prefer: "return=minimal",
          },
          body: JSON.stringify({
            name: entry.name,
            attendance: entry.attendance,
            guests: entry.guests,
            message: entry.message,
          }),
        });
      } catch (err) {
        console.warn("Supabase gagal, tapi data aman di LocalStorage.", err);
      }
    }
  });

  render();
})();
