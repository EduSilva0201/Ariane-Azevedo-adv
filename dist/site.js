const figure = document.querySelector(".hero-figure");
const imageSwitch = figure.querySelector(".image-switch");
imageSwitch.hidden = false;
imageSwitch.addEventListener("click", () => {
  const alternate = figure.classList.toggle("is-alternate");
  imageSwitch.setAttribute("aria-pressed", String(alternate));
});
