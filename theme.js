const root = document.documentElement;
const toggle = document.querySelector(".theme-toggle");
const systemTheme = matchMedia("(prefers-color-scheme: dark)");

function updateToggle() {
  const label =
    root.dataset.theme === "dark"
      ? "Switch to light mode"
      : "Switch to dark mode";
  toggle.setAttribute("aria-label", label);
  toggle.title = label;
}

toggle.addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  try {
    localStorage.setItem("theme", root.dataset.theme);
  } catch {}
  updateToggle();
});

systemTheme.addEventListener("change", (event) => {
  let preference;
  try {
    preference = localStorage.getItem("theme");
  } catch {}
  if (!preference) {
    root.dataset.theme = event.matches ? "dark" : "light";
    updateToggle();
  }
});

updateToggle();
document.getElementById("year").textContent = new Date().getFullYear();
