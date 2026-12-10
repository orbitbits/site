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

// Text that scripts write on the page, in the page language. The catalog is
// embedded in translated pages only; English passes through.
window.obT = function (source, values) {
  if (!window.obMessages) {
    const element = document.getElementById('ob-i18n');
    window.obMessages = element ? JSON.parse(element.textContent) : {};
  }
  const text = window.obMessages[source] || source;
  return values ? text.replace(/\{(\w+)\}/g, (match, name) => (name in values ? values[name] : match)) : text;
};
