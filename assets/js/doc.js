---
---

{% include assign.liquid %}

document.addEventListener('DOMContentLoaded', function () {

  // --- Doc Sidebar Top automatic ---
  const navbar = document.querySelector('.navbar-default');
  if (navbar) {
    const docSidebar = document.querySelector('.sidebar');
    const navbarHeight = navbar.offsetHeight;
    if (docSidebar) docSidebar.style.marginTop = navbarHeight + 'px';
  }

  // Elements
  const sidebar       = document.getElementById('sidebar');
  const docMain       = document.getElementById('main');
  const toggleBtn     = document.getElementById('sidebar-toggle');
  const resizeHandle  = document.getElementById('sidebar-resize');
  const tocScrollEl   = document.getElementById('sidebar-toc-container');
  const tocLinks      = [...document.querySelectorAll('#toc-list-doc .nav-link')];

  // ----- Smooth scroll for TOC links -----
  tocLinks.forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        window.scrollTo({ top: target.offsetTop - 90, behavior: 'smooth' });
        // On mobile, close sidebar after clicking a link
        if (isMobile()) closeMobileSidebar();
      }
    });
  });

  // ----- Sidebar scrollspy → auto-scroll TOC -----
  const headings = [...document.querySelectorAll('.content h2[id], .content h3[id], .content h4[id]')];

  const onScroll = () => {
    let activeHeading = null;
    for (const h of headings) {
      if (h.getBoundingClientRect().top <= 110) activeHeading = h;
    }
    tocLinks.forEach(l => l.classList.remove('active'));
    if (activeHeading) {
      const activeLink = document.querySelector(`#toc-list-doc a[href="#${activeHeading.id}"]`);
      if (activeLink) {
        activeLink.classList.add('active');
        if (tocScrollEl) {
          const linkTop   = activeLink.offsetTop;
          const scrollTop = tocScrollEl.scrollTop;
          const visible   = tocScrollEl.clientHeight;
          if (linkTop < scrollTop || linkTop > scrollTop + visible - 40) {
            tocScrollEl.scrollTo({ top: linkTop - visible / 2, behavior: 'smooth' });
          }
        }
      }
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ----- Mobile detection -----
  function isMobile() {
    return window.innerWidth < 992;
  }

  // ----- Mobile sidebar overlay backdrop -----
  let overlay = document.getElementById('sidebar-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'sidebar-overlay';
    overlay.style.cssText = [
      'position:fixed', 'inset:0', 'background:rgba(0,0,0,0.45)',
      'z-index:2039', 'display:none', 'opacity:0',
      'transition:opacity 0.25s ease'
    ].join(';');
    document.body.appendChild(overlay);
  }

  const MOBILE_SIDEBAR_WIDTH = 270;

  function openMobileSidebar() {
    if (!sidebar) return;
    sidebar.classList.add('sidebar--open');
    overlay.style.display = 'block';
    requestAnimationFrame(() => { overlay.style.opacity = '1'; });
    if (toggleBtn) {
      toggleBtn.classList.add('is-active');
    }
  }

  function closeMobileSidebar() {
    if (!sidebar) return;
    sidebar.classList.remove('sidebar--open');
    overlay.style.opacity = '0';
    setTimeout(() => { overlay.style.display = 'none'; }, 250);
    if (toggleBtn) {
      toggleBtn.classList.remove('is-active');
    }
  }

  overlay.addEventListener('click', closeMobileSidebar);

  // ----- Sidebar toggle (show / hide) -----
  const SIDEBAR_COLLAPSED_KEY = 'doc_sidebar_collapsed';
  const SIDEBAR_WIDTH_KEY     = 'doc_sidebar_width';

  function setSidebarCollapsed(collapsed) {
    if (!sidebar || !docMain) return;
    if (collapsed) {
      sidebar.classList.add('sidebar--collapsed');
      docMain.style.marginLeft = '0';
      if (toggleBtn) {
        toggleBtn.innerHTML = '<i class="bi bi-layout-sidebar"></i>';
      }
    } else {
      sidebar.classList.remove('sidebar--collapsed');
      const savedWidth = parseInt(localStorage.getItem(SIDEBAR_WIDTH_KEY)) || 280;
      sidebar.style.width = savedWidth + 'px';
      docMain.style.marginLeft = savedWidth + 'px';
      if (toggleBtn) {
        toggleBtn.innerHTML = '<i class="bi bi-layout-sidebar-inset"></i>';
      }
    }
    localStorage.setItem(SIDEBAR_COLLAPSED_KEY, String(collapsed));
  }

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      if (isMobile()) {
        // Mobile: toggle drawer via --open class
        const isOpen = sidebar.classList.contains('sidebar--open');
        isOpen ? closeMobileSidebar() : openMobileSidebar();
      } else {
        // Desktop: collapse/expand with width
        const isCollapsed = sidebar.classList.contains('sidebar--collapsed');
        setSidebarCollapsed(!isCollapsed);
      }
    });
  }

  // Restore saved state (desktop only)
  if (!isMobile()) {
    const wasCollapsed = localStorage.getItem(SIDEBAR_COLLAPSED_KEY) === 'true';
    setSidebarCollapsed(wasCollapsed);
  }

  // ----- Draggable sidebar resize (desktop only) -----
  if (resizeHandle && sidebar && docMain) {
    let isDragging = false;
    let startX     = 0;
    let startWidth = 0;

    resizeHandle.addEventListener('mousedown', (e) => {
      if (isMobile()) return;
      if (sidebar.classList.contains('sidebar--collapsed')) return;
      isDragging = true;
      startX     = e.clientX;
      startWidth = sidebar.offsetWidth;
      resizeHandle.classList.add('sidebar__resize-handle--dragging');
      document.body.style.cursor     = 'col-resize';
      document.body.style.userSelect = 'none';
    });

    document.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      const delta    = e.clientX - startX;
      const newWidth = Math.min(480, Math.max(180, startWidth + delta));
      sidebar.style.width          = newWidth + 'px';
      docMain.style.marginLeft     = newWidth + 'px';
      localStorage.setItem(SIDEBAR_WIDTH_KEY, String(newWidth));
    });

    document.addEventListener('mouseup', () => {
      if (!isDragging) return;
      isDragging = false;
      resizeHandle.classList.remove('sidebar__resize-handle--dragging');
      document.body.style.cursor     = '';
      document.body.style.userSelect = '';
    });

    // Restore saved width on desktop
    if (!isMobile()) {
      const savedWidth  = parseInt(localStorage.getItem(SIDEBAR_WIDTH_KEY));
      const wasCollapsed = localStorage.getItem(SIDEBAR_COLLAPSED_KEY) === 'true';
      if (savedWidth && !wasCollapsed) {
        sidebar.style.width      = savedWidth + 'px';
        docMain.style.marginLeft = savedWidth + 'px';
      }
    }
  }

  // ----- On resize: clean up mobile state when going to desktop -----
  window.addEventListener('resize', () => {
    if (!isMobile()) {
      sidebar?.classList.remove('sidebar--open');
      overlay.style.display  = 'none';
      overlay.style.opacity  = '0';
      // Restore desktop state
      const wasCollapsed = localStorage.getItem(SIDEBAR_COLLAPSED_KEY) === 'true';
      setSidebarCollapsed(wasCollapsed);
    }
  });

  // ----- Theme toggle (Light/Dark) -----
  const themeSelect = document.getElementById('theme-select');
  if (themeSelect) {
    const icon = document.getElementById('theme-icon');
    const brand = document.getElementById('brand');
    const root = document.documentElement;
    const iconMap = {
      dark: 'bi-moon-stars-fill',
      light: 'bi-sun-fill',
      system: 'bi-circle-half',
    };

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    function systemPrefersDark() {
      return mediaQuery.matches;
    }

    function applyVisuals(theme, resolvedTheme) {
      root.setAttribute('data-theme', resolvedTheme);

      icon.classList.remove('bi-sun-fill', 'bi-moon-stars-fill', 'bi-circle-half');
      icon.classList.add(iconMap[theme]);

      if (brand) {
        brand.src = resolvedTheme === 'dark'
          ? brand.dataset.light
          : brand.dataset.dark;
      }
    }

    function resolveTheme(theme) {
      if (theme === 'system') {
        return systemPrefersDark() ? 'dark' : 'light';
      }
      return theme;
    }

    function setTheme(theme) {
      const resolved = resolveTheme(theme);
      applyVisuals(theme, resolved);
      localStorage.setItem('theme', theme);
    }

    function bootTheme() {
      const saved = localStorage.getItem('theme') || 'system';
      themeSelect.value = saved;
      setTheme(saved);
    }

    // It reacts when the user changes the OS theme.
    mediaQuery.addEventListener('change', () => {
      const current = localStorage.getItem('theme');
      if (current === 'system') {
        setTheme('system');
      }
    });

    // Dropdown change
    themeSelect.addEventListener('change', (e) => {
      setTheme(e.target.value);
    });

    bootTheme();
  };

  // ----- Back to Top Button -----
  const backToTopBtn = document.getElementById('back-to-top');

  function handleBackToTopScroll() {
    if (!backToTopBtn) return;
    if (window.scrollY > 300) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  }

  if (backToTopBtn) {
    window.addEventListener('scroll', handleBackToTopScroll, { passive: true });
    handleBackToTopScroll();

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ----- Search in documentation -----
  (function () {
    const btn = document.getElementById('search-default-btn');
    const overlay = document.getElementById('search-overlay');
    const input = document.getElementById('search-overlay-input');
    const closeBtn = document.getElementById('search-overlay-close');

    if (!btn || !overlay || !input) return;

    let fuseInstance = null;
    let searchData = [];
    let searchDataPromise = null;

    async function loadData() {
      if (searchData.length) return;
      if (searchDataPromise) return searchDataPromise;

      searchDataPromise = (async () => {
        try {
          const menu = document.querySelector('meta[name="doc-menu"]')?.content;
          const version = document.querySelector('meta[name="doc-version"]')?.content;
          const res = await fetch('{{ doc_search_json }}');
          const all = await res.json();

          // Keep search scoped to the current product and documentation version.
          searchData = all.filter(d => {
            if (menu && d.menu !== menu) return false;
            if (version && d.version !== version) return false;
            return true;
          });

          fuseInstance = new Fuse(searchData, {
            keys: ['title', 'content', 'section'],
            includeMatches: true,
            includeScore: true,
            threshold: 0.3,
            ignoreLocation: true,
            minMatchCharLength: 2,
          });

          const q = input.value.trim();
          if (q) renderResults(fuseInstance.search(q), q);
        } catch (e) {
          console.error('Search data failed to load', e);
        }
      })();

      return searchDataPromise;
    }

    function openSearch() {
      overlay.classList.add('is-open');
      overlay.setAttribute('aria-hidden', 'false');
      btn.setAttribute('aria-expanded', 'true');
      setTimeout(() => input.focus(), 80);
      loadData();
    }

    function closeSearch() {
      overlay.classList.remove('is-open');
      overlay.setAttribute('aria-hidden', 'true');
      btn.setAttribute('aria-expanded', 'false');
      input.value = '';
      clearResults();
    }

    function clearResults() {
      const existing = document.getElementById('search-results-dropdown');
      if (existing) existing.remove();
    }

    function escapeHtml(value) {
      return String(value ?? '').replace(/[&<>"']/g, char => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
      })[char]);
    }

    function escapeRegExp(value) {
      return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }

    function getExactMatchRange(content, query) {
      const terms = query
        .toLowerCase()
        .split(/\s+/)
        .filter(term => term.length >= 2)
        .sort((a, b) => b.length - a.length);

      const lowerContent = content.toLowerCase();
      for (const term of terms) {
        const index = lowerContent.indexOf(term);
        if (index !== -1) return [index, index + term.length - 1];
      }

      return null;
    }

    function highlightExcerpt(excerpt, query) {
      const terms = query
        .split(/\s+/)
        .filter(term => term.length >= 2)
        .map(escapeRegExp);

      if (!terms.length) return escapeHtml(excerpt);

      return escapeHtml(excerpt).replace(
        new RegExp(`(${terms.join('|')})`, 'gi'),
        '<mark>$1</mark>'
      );
    }

    function getExcerpt(content, matches, query, pad = 100) {
      const text = String(content ?? '');
      if (!text) return '';

      const m = matches?.find(x => x.key === 'content');
      const range = getExactMatchRange(text, query) || m?.indices?.[0];
      if (!range) return `${escapeHtml(text.slice(0, 160))}…`;

      const [start, end] = range;
      const from = Math.max(0, start - pad);
      const to = Math.min(text.length, end + pad);
      const excerpt = `${from > 0 ? '…' : ''}${text.slice(from, to)}${to < text.length ? '…' : ''}`;

      return highlightExcerpt(excerpt, query);
    }

    function renderResults(results, query) {
      clearResults();
      const wrap = document.createElement('ul');
      wrap.id = 'search-results-dropdown';
      wrap.className = 'navbar-default__search-results';
      wrap.setAttribute('role', 'listbox');

      if (!results.length) {
        wrap.innerHTML = `<li class="navbar-default__search-results-empty">No results found.</li>`;
      } else {
        results.slice(0, 8).forEach(({ item, matches }) => {
          const li = document.createElement('li');
          li.className = 'navbar-default__search-results-item';
          li.setAttribute('role', 'option');
          li.innerHTML = `
            <a href="${item.url}" class="navbar-default__search-results-link">
              <div class="navbar-default__search-results-title">${escapeHtml(item.title)}</div>
              <div class="navbar-default__search-results-meta">${escapeHtml(item.menu)} · ${escapeHtml(item.section)}</div>
              <div class="navbar-default__search-results-excerpt">${getExcerpt(item.content, matches, query)}</div>
            </a>`;
          wrap.appendChild(li);
        });
      }

      overlay.appendChild(wrap);
    }

    input.addEventListener('input', () => {
      const q = input.value.trim();
      if (!q) { clearResults(); return; }
      if (!fuseInstance) return;
      renderResults(fuseInstance.search(q), q);
    });

    btn.addEventListener('click', openSearch);
    closeBtn.addEventListener('click', closeSearch);

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeSearch();
    });

    document.addEventListener('click', e => {
      if (overlay.classList.contains('is-open') &&
          !overlay.contains(e.target) &&
          e.target !== btn) {
        closeSearch();
      }
    });
  })();
  // ----- Version selector navigation -----
  (function () {
    const versionSelect = document.getElementById('doc-version-select');
    if (!versionSelect) return;

    versionSelect.addEventListener('change', function () {
      const newVersion  = this.value;
      const basePath    = this.dataset.basePath;   // e.g. "/tildr/docs"
      const currentSlug = this.dataset.currentSlug; // e.g. "commands" or "index"

      // Build the target URL: /tildr/documentation/<newVersion>/<slug>/
      let targetUrl;
      if (currentSlug === 'index' || currentSlug === '') {
        targetUrl = `${basePath}/${newVersion}/`;
      } else {
        targetUrl = `${basePath}/${newVersion}/${currentSlug}/`;
      }

      // Navigate (use replace so the back button goes back to the old version)
      window.location.href = targetUrl;
    });
  })();

});
