// Closes the language menus (navigation and footer) on an outside click or Escape.
(function () {
  // The component loads this once per menu; listen only once.
  if (window.obLanguageMenus) return;
  window.obLanguageMenus = true;
  const open = () => document.querySelectorAll('.lang-switch[open]');
  document.addEventListener('click', (event) => {
    open().forEach((menu) => {
      if (!menu.contains(event.target)) menu.open = false;
    });
  });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    open().forEach((menu) => {
      menu.open = false;
      menu.querySelector('summary').focus();
    });
  });
})();
