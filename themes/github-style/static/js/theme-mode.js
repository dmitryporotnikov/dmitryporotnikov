const themeKey = 'data-color-mode';
const root = document.documentElement;
const preferredMode = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
let initialMode;
try { initialMode = localStorage.getItem(themeKey); } catch { /* Storage is optional. */ }
root.setAttribute(themeKey, initialMode || preferredMode);

function switchTheme() {
  const mode = root.getAttribute(themeKey) === 'dark' ? 'light' : 'dark';
  root.setAttribute(themeKey, mode);
  try { localStorage.setItem(themeKey, mode); } catch { /* Keep this tab's setting. */ }
}
