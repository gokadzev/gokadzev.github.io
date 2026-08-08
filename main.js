const themeKey = "theme";
const themes = ["silver", "lavender", "cookie", "forest"];
const themePattern = /(silver|lavender|cookie|forest)-(light|dark)/;

function getActiveTheme() {
  const match = document.body.className.match(themePattern);
  return {
    family: match?.[1] || "silver",
    mode: match?.[2] || "light",
  };
}

function applyTheme(theme) {
  document.body.classList.remove(
    ...themes.flatMap((family) => [`${family}-light`, `${family}-dark`]),
  );
  document.body.classList.add(theme);
  localStorage.setItem(themeKey, theme);
  document.querySelectorAll("[data-family]").forEach((button) => {
    button.setAttribute(
      "aria-pressed",
      button.dataset.family === theme.split("-")[0],
    );
  });
  const themeIcon = document.querySelector("[data-theme-icon]");
  if (themeIcon) {
    const family = theme.split("-")[0];
    themeIcon.src = `svgs/themes/${family === "silver" ? "navy" : family}.svg`;
  }
  const modeButton = document.querySelector("[data-mode-toggle]");
  if (modeButton)
    modeButton.setAttribute(
      "data-mode",
      theme.endsWith("dark") ? "dark" : "light",
    );
}

function initTheme() {
  const storedTheme = localStorage.getItem(themeKey);
  const preferredTheme = window.matchMedia("(prefers-color-scheme: dark)")
    .matches
    ? "silver-dark"
    : "silver-light";
  applyTheme(storedTheme || preferredTheme);
}

function initNavigation() {
  const menuButton = document.querySelector("[data-menu-toggle]");
  const navLinks = document.querySelector("[data-nav-links]");
  if (!menuButton || !navLinks) return;

  menuButton.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      navLinks.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
    }
  });
}

function initThemeControls() {
  const themeMenu = document.querySelector("[data-theme-menu]");
  const menuButton = document.querySelector("[data-theme-menu-toggle]");
  const modeButton = document.querySelector("[data-mode-toggle]");
  if (!themeMenu || !menuButton || !modeButton) return;

  menuButton.addEventListener("click", (event) => {
    event.stopPropagation();
    themeMenu.classList.toggle("is-open");
  });
  themeMenu.addEventListener("click", (event) => {
    const button = event.target.closest("[data-family]");
    if (!button) return;
    const { mode } = getActiveTheme();
    applyTheme(`${button.dataset.family}-${mode}`);
    themeMenu.classList.remove("is-open");
  });
  modeButton.addEventListener("click", () => {
    const { family, mode } = getActiveTheme();
    applyTheme(`${family}-${mode === "dark" ? "light" : "dark"}`);
  });
  document.addEventListener("click", () =>
    themeMenu.classList.remove("is-open"),
  );
}

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initNavigation();
  initThemeControls();
});
