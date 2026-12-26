// Dark / light button. Loaded in <head> so the saved theme is set before the page is drawn.
// Without JavaScript the page still follows the system setting; only the button is missing.
const key = "css-garden-theme";
const systemDark = matchMedia("(prefers-color-scheme: dark)");

function savedTheme() {
  try {
    return localStorage.getItem(key);
  } catch {
    return null; // storage is blocked
  }
}

let theme = savedTheme();

function showTheme() {
  if (theme) document.documentElement.dataset.theme = theme;

  const button = document.querySelector(".theme");
  if (!button) return;
  const isDark = theme ? theme === "dark" : systemDark.matches;
  button.textContent = isDark ? "Light mode" : "Dark mode";
  button.hidden = false;
}

showTheme();
systemDark.addEventListener("change", showTheme);

document.addEventListener("DOMContentLoaded", () => {
  showTheme();
  document.querySelector(".theme").addEventListener("click", () => {
    const isDark = theme ? theme === "dark" : systemDark.matches;
    theme = isDark ? "light" : "dark";
    try {
      localStorage.setItem(key, theme);
    } catch {
      // storage is blocked: the choice lasts until the page is closed
    }
    showTheme();
  });
});

// The Back button can bring back a stored copy of the page with the old theme
addEventListener("pageshow", () => {
  theme = savedTheme() ?? theme;
  showTheme();
});
