const root = document.documentElement;
const toggle = document.querySelector(".theme-toggle");
function updateToggle() {
  const dark = root.dataset.theme === "dark";
  toggle.textContent = dark ? "Light view" : "Dark view";
  toggle.setAttribute(
    "aria-label",
    dark ? "Switch to light view" : "Switch to dark view",
  );
}
toggle.hidden = false;
toggle.addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  try {
    localStorage.setItem("theme", root.dataset.theme);
  } catch {}
  updateToggle();
});
updateToggle();
