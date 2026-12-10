// Closes the language menu on an outside click or Escape.
(function () {
  const menu = () => document.querySelector('.lang-switch[open]');
  document.addEventListener('click', (event) => {
    const open = menu();
    if (open && !open.contains(event.target)) open.open = false;
  });
  document.addEventListener('keydown', (event) => {
    const open = menu();
    if (event.key !== 'Escape' || !open) return;
    open.open = false;
    open.querySelector('summary').focus();
  });
})();
