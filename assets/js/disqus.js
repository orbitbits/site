---
---

(function() {
  window.loadDisqus = function() {
    const thread = document.getElementById('disqus_thread');
    if (!thread) return;

    // Check if Disqus is already loaded to avoid duplication
    if (window.DISQUS) {
      if (typeof window.DISQUS.reset === "function") {
        window.DISQUS.reset({
          reload: true,
          config: function () {
            this.page.identifier = window.location.pathname;
            this.page.url = window.location.href;
          }
        });
      }
      return;
    }

    const shortname = "{{ site.data.blog.post.disqus.shortname }}";
    if (!shortname) {
        console.warn("Disqus shortname not configured in _data/blog.yml");
        return;
    }

    const d = document, s = d.createElement('script');
    s.src = 'https://' + shortname + '.disqus.com/embed.js';
    s.setAttribute('data-timestamp', +new Date());
    (d.head || d.body).appendChild(s);
  };
})();
