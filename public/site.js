
const menu = document.querySelector(".mobile-menu");

menu.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.open) {
    menu.open = false;
    menu.querySelector("summary").focus();
  }
});

function revealDestination() {
  const id = window.location.hash.slice(1);
  const target = document.getElementById(id);
  if (!target) return;

  const services = target.closest(".area-card, #consultoria")?.querySelector("details");
  if (services) services.open = true;

  if (!target.hasAttribute("tabindex")) target.tabIndex = -1;
  target.focus({ preventScroll: true });
  target.scrollIntoView({ block: "start", behavior: "instant" });

  menu.open = false;
}

window.addEventListener("hashchange", revealDestination);
document.addEventListener("click", (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!link) {
    if (!menu.contains(event.target)) menu.open = false;
    return;
  }

  if (link.hash === window.location.hash) revealDestination();
});

revealDestination();

const pointerMotion = window.matchMedia(
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
);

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
