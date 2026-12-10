// Applies the saved theme before the page is painted. Dark is the default; the
// operating system preference is deliberately not consulted.
(function () {
  let theme = null;
  try {
    theme = localStorage.getItem('orbitbits-theme');
  } catch {
    // Storage can be blocked; the default theme applies.
  }
  document.documentElement.setAttribute('data-theme', theme === 'light' ? 'light' : 'dark');
})();
