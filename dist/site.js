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

for (const card of document.querySelectorAll(".area-card")) {
  card.addEventListener("pointermove", (event) => {
    if (!pointerMotion.matches || event.pointerType === "touch") return;

    const bounds = card.getBoundingClientRect();
    const x = Math.min(1, Math.max(0, (event.clientX - bounds.left) / bounds.width));
    const y = Math.min(1, Math.max(0, (event.clientY - bounds.top) / bounds.height));
    card.style.setProperty("--card-x", `${x * 100}%`);
    card.style.setProperty("--card-y", `${y * 100}%`);
    card.style.setProperty("--card-tilt-x", `${(0.5 - y) * 10}deg`);
    card.style.setProperty("--card-tilt-y", `${(x - 0.5) * 10}deg`);
  });

  card.addEventListener("pointerleave", () => {
    card.style.removeProperty("--card-tilt-x");
    card.style.removeProperty("--card-tilt-y");
  });
}
