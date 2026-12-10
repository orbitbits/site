// Theme switching: the navigation button and the documentation select.
(function () {
  // The documentation renders the select twice, so this file can run twice.
  if (window.orbitbitsTheme) return;
  window.orbitbitsTheme = true;

  const KEY = 'orbitbits-theme';
  const root = document.documentElement;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const current = () => (root.dataset.theme === 'light' ? 'light' : 'dark');

  function render() {
    const theme = current();
    const label = window.obT(theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme');
    document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
      button.setAttribute('aria-label', label);
      button.title = label;
    });
    document.querySelectorAll('[data-theme-select] select').forEach((select) => {
      select.value = theme;
    });
  }

  function apply(theme) {
    root.dataset.theme = theme;
    render();
    window.dispatchEvent(new CustomEvent('themechange', { detail: { theme } }));
  }

  function select(theme) {
    try {
      localStorage.setItem(KEY, theme);
    } catch {
      // The choice then lasts for this page only.
    }
    // A short cross-fade of the whole page, where the browser supports it.
    if (document.startViewTransition && !reducedMotion.matches) {
      // A second switch skips the running fade; that rejection is expected.
      document.startViewTransition(() => apply(theme)).finished.catch(() => {});
    } else {
      apply(theme);
    }
  }

  document.addEventListener('click', (event) => {
    if (event.target.closest('[data-theme-toggle]')) {
      select(current() === 'light' ? 'dark' : 'light');
    }
  });

  document.addEventListener('change', (event) => {
    if (event.target.closest('[data-theme-select]')) {
      select(event.target.value === 'light' ? 'light' : 'dark');
    }
  });

  // Another tab changed the preference.
  window.addEventListener('storage', (event) => {
    if (event.key === KEY) apply(event.newValue === 'light' ? 'light' : 'dark');
  });

  // Pages restored from the back/forward cache may carry the previous theme.
  window.addEventListener('pageshow', (event) => {
    if (!event.persisted) return;
    try {
      apply(localStorage.getItem(KEY) === 'light' ? 'light' : 'dark');
    } catch {
      render();
    }
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', render);
  } else {
    render();
  }
})();
