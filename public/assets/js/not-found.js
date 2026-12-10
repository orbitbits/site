// Shows the 404 text in the language of the missing address.
(function () {
  const [, prefix] = location.pathname.split('/');
  const text = JSON.parse(document.getElementById('error-messages').textContent)[prefix];
  if (!text) return;
  const set = (selector, value) => {
    const element = document.querySelector(selector);
    if (element && value) element.textContent = value;
  };
  document.documentElement.lang = text.lang;
  set('.error__title', text.title);
  set('.error__description p', text.description);
  set('.error__button', text.button);
  document.querySelector('.error__button')?.setAttribute('href', `/${prefix}/`);
})();
