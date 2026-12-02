const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.getElementById("navegacao");
menuToggle.hidden = false;

function setMenuOpen(open) {
  menuToggle.setAttribute("aria-expanded", String(open));
}

menuToggle.addEventListener("click", () => {
  setMenuOpen(menuToggle.getAttribute("aria-expanded") === "false");
});

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenuOpen(false);
});

menuToggle.closest("header").addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

if ("IntersectionObserver" in window) {
  const fixedContact = document.querySelector(".whatsapp-fixed");
  const heroObserver = new IntersectionObserver(([entry]) => {
    fixedContact.classList.toggle("is-over-hero", entry.isIntersecting);
  });
  heroObserver.observe(document.querySelector(".hero"));
}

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
