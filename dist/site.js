const mobileMenu = document.querySelector(".mobile-menu");
const menuSummary = mobileMenu.querySelector("summary");

mobileMenu.addEventListener("click", (event) => {
  if (event.target.closest("a")) mobileMenu.open = false;
});

mobileMenu.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && mobileMenu.open) {
    mobileMenu.open = false;
    menuSummary.focus();
  }
});

document.addEventListener("click", (event) => {
  if (mobileMenu.open && !mobileMenu.contains(event.target)) mobileMenu.open = false;
});
