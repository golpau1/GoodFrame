(() => {
  const slides = [...document.querySelectorAll(".hero-slide")];
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  let readySlides = [];
  let current = slides[0];
  let cycleTimer;
  let fadeTimer;

  function advance() {
    const next = readySlides[(readySlides.indexOf(current) + 1) % readySlides.length];
    if (!next || next === current) return;
    slides.forEach((slide) => slide.classList.remove("is-leaving"));
    current.classList.add("is-leaving");
    current.classList.remove("is-active");
    next.classList.add("is-active");
    current = next;
    clearTimeout(fadeTimer);
    fadeTimer = setTimeout(() => {
      slides.forEach((slide) => slide.classList.remove("is-leaving"));
    }, 800);
  }

  function updatePlayback() {
    clearInterval(cycleTimer);
    if (reducedMotion.matches) {
      clearTimeout(fadeTimer);
      slides.forEach((slide) => {
        slide.classList.toggle("is-active", slide === slides[0]);
        slide.classList.remove("is-leaving");
      });
      current = slides[0];
    }
    if (readySlides.length < 2 || reducedMotion.matches || document.hidden || document.documentElement.dataset.page !== "home") return;
    cycleTimer = setInterval(advance, 3000);
  }

  // Decode each responsive image before it can become visible; keep the first
  // photograph on screen during slow downloads and exclude failed images.
  Promise.all(slides.map(async (slide) => {
    try {
      await slide.querySelector("img").decode();
      return slide;
    } catch {
      return null;
    }
  })).then((decoded) => {
    readySlides = decoded.filter(Boolean);
    updatePlayback();
  });
  document.addEventListener("visibilitychange", updatePlayback);
  reducedMotion.addEventListener("change", updatePlayback);
  new MutationObserver(updatePlayback).observe(document.documentElement, { attributes:true, attributeFilter:["data-page"] });
})();
