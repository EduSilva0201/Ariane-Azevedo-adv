const stage = document.querySelector(".hero-stage");
const portraitFrame = stage.querySelector(".hero-figure");
const pointerMotion = window.matchMedia(
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
);

stage.addEventListener("pointermove", (event) => {
  if (!pointerMotion.matches || event.pointerType === "touch") return;

  const bounds = stage.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width;
  const y = (event.clientY - bounds.top) / bounds.height;
  const portrait = portraitFrame.getBoundingClientRect();
  const shiftX = (x - 0.5) * 16;
  const shiftY = (y - 0.5) * 10;
  stage.style.setProperty("--mask-x", `${event.clientX - portrait.left - shiftX}px`);
  stage.style.setProperty("--mask-y", `${event.clientY - portrait.top - shiftY}px`);
  stage.style.setProperty("--portrait-x", `${shiftX}px`);
  stage.style.setProperty("--portrait-y", `${shiftY}px`);
  stage.classList.add("is-tracking");
});

stage.addEventListener("pointerleave", () => {
  stage.classList.remove("is-tracking");
  stage.style.removeProperty("--portrait-x");
  stage.style.removeProperty("--portrait-y");
});
