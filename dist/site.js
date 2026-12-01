const stage = document.querySelector(".hero-stage");
const portrait = stage.querySelector(".portrait");
const pointerMotion = window.matchMedia(
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
);

stage.addEventListener("pointermove", (event) => {
  if (!pointerMotion.matches || event.pointerType === "touch") return;

  const bounds = portrait.getBoundingClientRect();
  stage.style.setProperty("--mask-x", `${event.clientX - bounds.left}px`);
  stage.style.setProperty("--mask-y", `${event.clientY - bounds.top}px`);
  stage.classList.add("is-tracking");
});

stage.addEventListener("pointerleave", () => {
  stage.classList.remove("is-tracking");
});
