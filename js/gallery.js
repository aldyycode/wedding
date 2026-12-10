// ================================================
// GALERI + LIGHTBOX
// ================================================
(function () {
  const images = [
    "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80",
    "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&q=80",
    "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&q=80",
    "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&q=80",
    "https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=800&q=80",
    "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800&q=80",
  ];

  const grid = document.getElementById("gallery");
  if (!grid) return;

  grid.innerHTML = images
    .map(
      (src, i) =>
        `<div class="overflow-hidden rounded-lg cursor-pointer group">
      <img src="${src}" alt="Gallery ${i + 1}"
           class="w-full h-40 sm:h-52 object-cover group-hover:scale-110 transition-transform duration-500"
           data-index="${i}" loading="lazy" />
    </div>`,
    )
    .join("");

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const closeBtn = document.getElementById("closeLightbox");

  grid.addEventListener("click", (e) => {
    if (e.target.tagName === "IMG") {
      lightboxImg.src = e.target.src.replace("w=800", "w=1600");
      lightbox.classList.add("active");
    }
  });

  function close() {
    lightbox.classList.remove("active");
    lightboxImg.src = "";
  }
  closeBtn.addEventListener("click", close);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });
})();
