(function() {
  function setGiscusTheme() {
    const iframe = document.querySelector('iframe.giscus-frame');
    if (!iframe) return;

    // Comments follow the site theme, not the system preference.
    const giscusConfig = __GISCUS_CONFIG__;
    const light = document.documentElement.dataset.theme === 'light';

    iframe.contentWindow.postMessage(
      { giscus: { setConfig: { theme: light ? giscusConfig.theme_light || 'light' : giscusConfig.theme_dark || 'dark' } } },
      'https://giscus.app'
    );
  }

  document.addEventListener('DOMContentLoaded', function() {
    setTimeout(setGiscusTheme, 1000);
  });

  window.addEventListener('themechange', setGiscusTheme);

  // The frame announces itself when it is ready, which may be after the timeout.
  let announced = false;
  window.addEventListener('message', function(event) {
    if (announced || event.origin !== 'https://giscus.app') return;
    announced = true;
    setGiscusTheme();
  });

  window.setGiscusTheme = setGiscusTheme;
})();
