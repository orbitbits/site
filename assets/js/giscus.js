---
---

(function() {
  function getGiscusTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) return savedTheme;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function setGiscusTheme() {
    const iframe = document.querySelector('iframe.giscus-frame');
    if (!iframe) return;

    const theme = getGiscusTheme();
    const giscusConfig = {{ site.data.blog.post.comments.giscus | jsonify }};

    const themeMap = {
      light: giscusConfig.theme_light || 'light',
      dark: giscusConfig.theme_dark || 'dark'
    };

    iframe.contentWindow.postMessage(
      { giscus: { setConfig: { theme: themeMap[theme] || theme } } },
      'https://giscus.app'
    );
  }

  document.addEventListener('DOMContentLoaded', function() {
    setTimeout(setGiscusTheme, 1000);
  });

  window.addEventListener('themechange', setGiscusTheme);

  window.setGiscusTheme = setGiscusTheme;
})();
