(function() {
  function setGiscusTheme() {
    const iframe = document.querySelector('iframe.giscus-frame');
    if (!iframe) return;

    // Article pages are dark, whatever the system preference is.
    const giscusConfig = __GISCUS_CONFIG__;

    iframe.contentWindow.postMessage(
      { giscus: { setConfig: { theme: giscusConfig.theme_dark || 'dark' } } },
      'https://giscus.app'
    );
  }

  document.addEventListener('DOMContentLoaded', function() {
    setTimeout(setGiscusTheme, 1000);
  });

  window.addEventListener('themechange', setGiscusTheme);

  window.setGiscusTheme = setGiscusTheme;
})();
