// ================================================
// LOGIKA UTAMA: Cover, Musik, Countdown, Scroll, Dark Mode, Copy, Calendar
// ================================================

/* ---------- Cover & Musik ---------- */
const cover = document.getElementById("cover");
const openBtn = document.getElementById("openBtn");
const mainContent = document.getElementById("mainContent");
const bgMusic = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");
const playIcon = document.getElementById("playIcon");
const pauseIcon = document.getElementById("pauseIcon");

function startMusic() {
  bgMusic
    .play()
    .then(() => {
      playIcon.classList.add("hidden");
      pauseIcon.classList.remove("hidden");
    })
    .catch(() => {
      // Browser bisa block autoplay; tidak apa-apa, user bisa toggle manual
    });
}

openBtn.addEventListener("click", () => {
  cover.classList.add("hidden-cover");
  mainContent.classList.remove("opacity-0");
  mainContent.classList.add("opacity-100");
  startMusic();
  setTimeout(() => cover.remove(), 1100);
});

musicToggle.addEventListener("click", () => {
  if (bgMusic.paused) {
    bgMusic.play();
    playIcon.classList.add("hidden");
    pauseIcon.classList.remove("hidden");
  } else {
    bgMusic.pause();
    playIcon.classList.remove("hidden");
    pauseIcon.classList.add("hidden");
  }
});

/* ---------- Countdown Timer ---------- */
function initCountdown() {
  const target = new Date(window.WEDDING_CONFIG.eventDate).getTime();
  const wrap = document.getElementById("countdown");
  if (!wrap) return;

  const units = [
    {label: "Hari", ms: 86400000},
    {label: "Jam", ms: 3600000},
    {label: "Menit", ms: 60000},
    {label: "Detik", ms: 1000},
  ];

  function render() {
    let diff = target - Date.now();
    if (diff < 0) diff = 0;
    wrap.innerHTML = units
      .map((u) => {
        const val = Math.floor(diff / u.ms);
        diff -= val * u.ms;
        return `<div class="count-item">
        <div class="font-serif text-2xl sm:text-3xl text-sage dark:text-gold">${val}</div>
        <div class="text-[10px] sm:text-xs uppercase tracking-wider text-charcoal/60 dark:text-gray-400">${u.label}</div>
      </div>`;
      })
      .join("");
  }
  render();
  setInterval(render, 1000);
}

/* ---------- Scroll Reveal (IntersectionObserver) ---------- */
function initScrollReveal() {
  const els = document.querySelectorAll(".fade-in");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          io.unobserve(e.target);
        }
      });
    },
    {threshold: 0.15},
  );
  els.forEach((el) => io.observe(el));
}

/* ---------- Dark Mode ---------- */
const themeToggle = document.getElementById("themeToggle");
const sunIcon = document.getElementById("sunIcon");
const moonIcon = document.getElementById("moonIcon");

function applyTheme(theme) {
  if (theme === "dark") {
    document.documentElement.classList.add("dark");
    sunIcon.classList.remove("hidden");
    moonIcon.classList.add("hidden");
  } else {
    document.documentElement.classList.remove("dark");
    sunIcon.classList.add("hidden");
    moonIcon.classList.remove("hidden");
  }
}
const savedTheme =
  localStorage.getItem("theme") ||
  (window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light");
applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const next = document.documentElement.classList.contains("dark")
    ? "light"
    : "dark";
  localStorage.setItem("theme", next);
  applyTheme(next);
});

/* ---------- Toast ---------- */
function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.style.opacity = "1";
  clearTimeout(t._timer);
  t._timer = setTimeout(() => {
    t.style.opacity = "0";
  }, 2200);
}
window.showToast = showToast;

/* ---------- Copy Rekening ---------- */
function initCopyButtons() {
  document.querySelectorAll(".copyBtn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.dataset.copy;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(text);
        } else {
          const ta = document.createElement("textarea");
          ta.value = text;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          ta.remove();
        }
        showToast("Berhasil disalin!");
      } catch (err) {
        showToast("Gagal menyalin, salin manual ya.");
      }
    });
  });
}

/* ---------- Google Calendar Links ---------- */
function initCalendarButtons() {
  document.querySelectorAll("[data-cal]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const key = link.dataset.cal;
      const c = window.WEDDING_CONFIG.calendar[key];
      if (!c) return;
      const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(c.title)}&dates=${c.start}/${c.end}&location=${encodeURIComponent(c.location)}&details=${encodeURIComponent("Undangan Pernikahan Raka & Sinta")}`;
      window.open(url, "_blank");
    });
  });
}

/* ---------- Init All ---------- */
document.addEventListener("DOMContentLoaded", () => {
  initCountdown();
  initScrollReveal();
  initCopyButtons();
  initCalendarButtons();
});
