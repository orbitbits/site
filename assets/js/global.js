---
---

document.addEventListener("DOMContentLoaded", () => {

  /* ── Reveal on scroll ── */
  const reveals = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }});
  }, { threshold: 0.12 });
  reveals.forEach(el => io.observe(el));

  // Parallax on scroll
  const parallaxEls = document.querySelectorAll("[data-parallax]");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        }
      });
    },
    { threshold: 0.14 },
  );

  let ticking = false;
  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const isMobile = window.matchMedia("(max-width: 991.98px)").matches;
  const disableParallax = prefersReduced || isMobile;

  function onScroll() {
    if (disableParallax) return;
    if (ticking) return;

    window.requestAnimationFrame(() => {
      const y = window.scrollY;
      parallaxEls.forEach((el) => {
        const ratio = Number(el.dataset.parallax || 0.16);
        const movement = y * ratio;
        el.style.transform = `translate3d(0, ${movement}px, 0)`;
      });
      ticking = false;
    });

    ticking = true;
  }

  if (!disableParallax) {
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  } else {
    parallaxEls.forEach((el) => {
      el.style.transform = "translate3d(0, 0, 0)";
    });
  }

  // ----- Change the text color of the name "Bits" in OrbitBits -----
  function wrapBits(root) {
    const walker = document.createTreeWalker(
      root,
      NodeFilter.SHOW_TEXT,
      null,
      false
    );
    const textNodes = [];
    while (walker.nextNode()) {
      textNodes.push(walker.currentNode);
    }
    textNodes.forEach(node => {
      const text = node.nodeValue;
      const index = text.indexOf("Bits");
      if (index === -1) return;
      const before = text.slice(0, index);
      const bits = text.slice(index);
      const beforeNode = document.createTextNode(before);
      const span = document.createElement("span");
      span.className = "brand__text__bits";
      span.textContent = bits;
      node.parentNode.insertBefore(beforeNode, node);
      node.parentNode.insertBefore(span, node);
      node.parentNode.removeChild(node);
    });
  }
  const elements = document.querySelectorAll(".brand__text");
  elements.forEach(el => wrapBits(el));



  // ----- PROGRESSBAR CONTAINER -----
  const progressBar   = document.getElementById('readingProgress');

  if (progressBar) {
    window.addEventListener('scroll', () => {
      const winScroll = document.documentElement.scrollTop;
      const height    = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (progressBar && height > 0) {
        progressBar.style.width = ((winScroll / height) * 100) + '%';
      }
    }, { passive: true });
  }
  // ----- PROGRESSBAR CONTAINER -----

  // ----- INITIALIZE ALL TOOLTIPS -----
  const initTooltips = () => {
    const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]');
    tooltipTriggerList.forEach(el => {
      if (!bootstrap.Tooltip.getInstance(el)) {
        new bootstrap.Tooltip(el, {
          boundary: document.body,
          container: 'body'
        });
      }
    });
  };
  initTooltips();
  // ----- INITIALIZE ALL TOOLTIPS -----

  // ----- PRELOADER -----
  {% if jekyll.environment == 'production' %}
    window.addEventListener('load', function() {
      const preloader = document.getElementById("preloader");

      if (preloader) {
        setTimeout(() => {
          preloader.classList.add("hide");
        }, 500);
      }
    });
  {% else %}
    const preloader = document.getElementById("preloader");
    preloader.classList.add("hide");
  {% endif %}
  // ----- PRELOADER -----

  // ----- DECORATIVE HEAVY EFFECTS ON MOBILE -----
  if (window.matchMedia("(max-width: 991.98px)").matches) {
    document.querySelectorAll(".cube-cluster").forEach((element) => element.remove());
  }
  // ----- DECORATIVE HEAVY EFFECTS ON MOBILE -----

  // ----- SCROLL TREATMENT -----
  const normalizePath = (value) => (value || "/").replace(/\/+$/, "") || "/";

  const initScrollSpyLinks = (selector, offset = 140) => {
    const links = [...document.querySelectorAll(selector)];
    if (!links.length) return;

    const pairs = links
      .map((link) => {
        const href = link.getAttribute("href") || "";
        let url;

        try {
          url = new URL(href, window.location.origin);
        } catch (error) {
          return null;
        }

        const samePage =
          normalizePath(url.pathname) ===
          normalizePath(window.location.pathname);
        if (!samePage || !url.hash) return null;

        const id = url.hash.replace(/^#/, "");
        const el = document.getElementById(id);
        if (!el) return null;

        return { link, el };
      })
      .filter(Boolean);

    if (!pairs.length) return;

    const update = () => {
      let active = null;
      for (const { link, el } of pairs) {
        if (el.getBoundingClientRect().top <= offset) {
          active = link;
        }
      }

      pairs.forEach(({ link }) => link.classList.remove("is-active"));
      if (active) active.classList.add("is-active");
    };

    window.addEventListener("scroll", update, { passive: true });
    update();
  };

  initScrollSpyLinks(".navbar-default__nav-right a");
  // ----- SCROLL TREATMENT -----

  // ----- MENU MOBILE -----
  const menuBtn = document.querySelector(".navbar-default__mobile__menu-btn");
  const offcanvasEl = document.getElementById("nvMenuMobile");
  const menuIcon = menuBtn?.querySelector("i");

  // Sliding Panels Logic
  const panelsWrapper = document.getElementById("nv-mobile-panels");
  const slideToggles = document.querySelectorAll(".menu-mobile__slide-toggle");
  const backButtons = document.querySelectorAll(".nv-mobile-panel__back");

  const resetMobilePanels = () => {
    if (!panelsWrapper) return;
    panelsWrapper.classList.remove("is-shifted");
    // Wait for slide animation to finish before hiding sub panels
    setTimeout(() => {
      document.querySelectorAll(".nv-mobile-panel--sub").forEach(p => p.classList.remove("is-active"));
    }, 350);
  };

  if (slideToggles.length && panelsWrapper) {
    slideToggles.forEach(toggle => {
      toggle.addEventListener("click", (e) => {
        const targetId = toggle.getAttribute("data-target");
        const targetPanel = document.querySelector(targetId);
        if (targetPanel) {
          targetPanel.classList.add("is-active");
          // Small delay to ensure display:block applies before sliding
          requestAnimationFrame(() => {
            panelsWrapper.classList.add("is-shifted");
          });
        }
      });
    });

    backButtons.forEach(btn => {
      btn.addEventListener("click", resetMobilePanels);
    });
  }

  if (menuBtn && offcanvasEl && menuIcon) {
    offcanvasEl.addEventListener("show.bs.offcanvas", () => {
      menuBtn.classList.add("is-open");
      menuIcon.classList.remove("bi-list");
      menuIcon.classList.add("bi-x-lg");
    });

    offcanvasEl.addEventListener("hidden.bs.offcanvas", () => {
      menuBtn.classList.remove("is-open");
      menuIcon.classList.remove("bi-x-lg");
      menuIcon.classList.add("bi-list");
      resetMobilePanels(); // Reset panels when closing the menu entirely
    });

    offcanvasEl.addEventListener("click", (event) => {
      const targetLink = event.target.closest("a");
      if (!targetLink) return;

      const instance = window.bootstrap?.Offcanvas.getInstance(offcanvasEl);
      instance?.hide();
    });
  }
  // ----- MENU MOBILE -----

  // ----- COOKIES -----
  {% if jekyll.environment == 'production' %}
  const COOKIE_NAME = "cookies_consent";
  const cookieBanner = document.getElementById('cookie-banner');
  const btnAcceptCookies = document.getElementById('btn-accept-cookies');
  const btnRejectCookies = document.getElementById('btn-reject-cookies');

  if (cookieBanner && !localStorage.getItem(COOKIE_NAME)) {
    cookieBanner.style.display = 'block';
  }

  if (btnAcceptCookies && cookieBanner) {
    btnAcceptCookies.addEventListener('click', function() {
      localStorage.setItem(COOKIE_NAME, 'true');
      cookieBanner.style.display = 'none';

      if (typeof activeTrackers === "function") {
          activeTrackers();
      }
    });
  }

  if (btnRejectCookies && cookieBanner) {
    btnRejectCookies.addEventListener('click', function() {
      localStorage.setItem(COOKIE_NAME, "false");
      cookieBanner.style.display = 'none';
      console.log("Trackers were not loaded by user choice.");
    });
  }
  {% endif %}
  // ----- COOKIES -----


  // ----- HIGHLIGHT CODE -----
  document.querySelectorAll("div.highlight, figure.highlight").forEach(highlightBlock => {
    const container = document.createElement("div");
    container.className = "code-block__container";
    const header = document.createElement("div");
    header.className = "code-block__header";

    // adding button copy
    const button = document.createElement("button");
    button.className = "copy-btn";
    button.type = "button";
    button.setAttribute("data-bs-toggle", "tooltip");
    button.setAttribute("data-bs-placement", "top");
    button.setAttribute("title", "Copy to clipboard");
    button.setAttribute("aria-label", "Copy to clipboard");

    const icon = document.createElement("i");
    icon.className = "bi bi-clipboard";
    button.appendChild(icon);

    header.appendChild(button);

    highlightBlock.parentNode.insertBefore(container, highlightBlock);
    container.appendChild(header);
    container.appendChild(highlightBlock);

    new bootstrap.Tooltip(button);

    // event copy
    button.addEventListener("click", () => {
      const codeElement = highlightBlock.querySelector("td.code");
      const textToCopy = codeElement ? codeElement.innerText.trim() : highlightBlock.innerText.trim();

        navigator.clipboard.writeText(textToCopy).then(() => {
        icon.className = "bi bi-clipboard-check";

        button.setAttribute('data-bs-original-title', 'Copied!');

        const tip = bootstrap.Tooltip.getInstance(button);
        button.setAttribute('data-bs-original-title', 'Copied!');
        tip.show();

        setTimeout(() => {
          icon.className = "bi bi-clipboard";
          button.setAttribute('data-bs-original-title', 'Copy to clipboard');
          tip.hide();
        }, 2000);
      });
    });
  });
  // ----- HIGHLIGHT CODE ----

  // ----- DETAILS ----
  const detailsStart = document.getElementById("details-start");

  if (detailsStart) {
    if (window.__jekyll_details_setup) return;
      window.__jekyll_details_setup = true;

      function initDetails(){
        const starts = document.querySelectorAll('.details-start');
        starts.forEach(start => {
          const summary = start.getAttribute('data-summary') || 'Details';

          let end = start.nextSibling;
          while(end && !(end.nodeType === 1 && end.classList.contains('details-end'))){
            end = end.nextSibling;
          }
          if(!end) return;

          let node = start.nextSibling;
          const content = [];
          while(node && node !== end){
            const next = node.nextSibling;
            if(node.nodeType === Node.ELEMENT_NODE || (node.nodeType === Node.TEXT_NODE && node.textContent.trim())){
              content.push(node.cloneNode(true));
            }
            node = next;
          }

          const details = document.createElement('details');
          const sum = document.createElement('summary');
          sum.textContent = summary;
          details.appendChild(sum);

          const wrapper = document.createElement('div');
          wrapper.className = 'details-content-wrapper';

          content.forEach(el => wrapper.appendChild(el));

          details.appendChild(wrapper);

          start.parentNode.insertBefore(details, start);
          let cur = start;
          while(cur){
            const next = cur.nextSibling;
            cur.remove();
            if(cur === end) break;
            cur = next;
          }
        });
      }

      if(document.readyState === 'loading')
        document.addEventListener('DOMContentLoaded', initDetails);
      else
        initDetails();
  }



  // ----- TABS ----
  const tabsStart = document.getElementById("tabs-start");

  if (tabsStart) {
    if (window.__simple_tabs_installed) return;
      window.__simple_tabs_installed = true;

      function processTabs() {
        var starts = Array.from(document.querySelectorAll('.tabs-start'));
        starts.forEach(function (start) {
          var end = start.nextSibling;
          while (end && !(end.nodeType === 1 && end.classList && end.classList.contains('tabs-end'))) {
            end = end.nextSibling;
          }
          if (!end) return;

          var node = start.nextSibling;
          var tabs = [];
          var currentTab = null;
          while (node && node !== end) {
            var next = node.nextSibling;
            if (node.nodeType === Node.TEXT_NODE && !node.textContent.trim()) {
              node = next; continue;
            }
            var text = (node.textContent || '').trim();
            var m = text.match(/^\s*tab\d*\s*:\s*(.+)$/i);
            if (m) {
              currentTab = { title: m[1].trim(), nodes: [] };
              tabs.push(currentTab);
              if (node.parentNode) node.parentNode.removeChild(node);
            } else if (currentTab) {
              currentTab.nodes.push(node);
            } else {
            }
            node = next;
          }

          if (tabs.length === 0) {
            return;
          }

          var wrap = document.createElement('div');
          wrap.className = 'tabs-wrap';

          var nav = document.createElement('div');
          nav.className = 'tabs-nav';

          var panels = document.createElement('div');
          panels.className = 'tabs-panels';

          tabs.forEach(function (tab, i) {
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'tab-btn' + (i === 0 ? ' active' : '');
            btn.setAttribute('data-idx', i);
            btn.textContent = tab.title;
            btn.addEventListener('click', function () {
              var idx = +this.getAttribute('data-idx');
              wrap.querySelectorAll('.tab-btn').forEach(function (b) {
                b.classList.toggle('active', +b.getAttribute('data-idx') === idx);
              });
              wrap.querySelectorAll('.tab-panel').forEach(function (p, pi) {
                p.classList.toggle('active', pi === idx);
              });
            });
            nav.appendChild(btn);

            var panel = document.createElement('div');
            panel.className = 'tab-panel' + (i === 0 ? ' active' : '');
            tab.nodes.forEach(function (n) {
              panel.appendChild(n.cloneNode(true));
            });
            panels.appendChild(panel);
          });

          wrap.appendChild(nav);
          wrap.appendChild(panels);

          start.parentNode.insertBefore(wrap, start);

          var cur = start;
          while (cur) {
            var nx = cur.nextSibling;
            if (cur.parentNode) cur.parentNode.removeChild(cur);
            if (cur === end) break;
            cur = nx;
          }
        });
      }

      if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', processTabs);
      else processTabs();
  }

  // ------ Fallback brand offline  ---------
  // const brand = document.getElementById("brand");

  // function getTheme() {
  //   return document.documentElement.classList.contains("dark")
  //     ? "light"
  //     : "dark";
  // }

  // function applyBrand() {
  //   const theme = getTheme();

  //   brand.src =
  //     theme === "dark"
  //       ? brand.dataset.light
  //       : brand.dataset.dark;
  // }

  // brand.onerror = () => {
  //   const theme = getTheme();

  //   brand.src =
  //     theme === "dark"
  //       ? brand.dataset.fallbackLight
  //       : brand.dataset.fallbackDark;
  // };

  // applyBrand();

});
