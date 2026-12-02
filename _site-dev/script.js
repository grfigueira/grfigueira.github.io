document.querySelectorAll(".card").forEach((card) => {
  const preview = card.querySelector("img[data-preview-src]");
  if (preview) {
    const still = preview.getAttribute("src");
    const link = card.closest("a");
    const updatePreview = () => {
      const active = card.matches(":hover") || (link && link.matches(":focus-visible"));
      preview.setAttribute("src", active ? preview.dataset.previewSrc : still);
    };

    card.addEventListener("pointerenter", updatePreview);
    card.addEventListener("pointerleave", updatePreview);
    if (link) {
      link.addEventListener("focus", updatePreview);
      link.addEventListener("blur", updatePreview);
    }
  }

  const v = card.querySelector("video");
  if (!v) return;

  const start = () => v.play().catch(() => {});
  const stop = () => { v.pause(); v.currentTime = 0; };

  card.addEventListener("pointerenter", start);
  card.addEventListener("pointerleave", stop);
  card.addEventListener("click", () => (v.paused ? start() : stop()));

  v.addEventListener("play", () => (v.style.opacity = 1));
  v.addEventListener("pause", () => (v.style.opacity = 0));
});
