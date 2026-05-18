// NÃO DELETAR/APAGAR.

// ---
// ---

// {% include assign.liquid %}

// document.addEventListener("DOMContentLoaded", () => {

//   // ---- SHARED SEARCH FILTER -----
//   const postCards = document.querySelectorAll('.blog-post-card');

//   function filterPosts(term) {
//     const t = term.toLowerCase().trim();
//     postCards.forEach(card => {
//       const match =
//         (card.getAttribute('data-title') || '').toLowerCase().includes(t) ||
//         (card.getAttribute('data-tags') || '').toLowerCase().includes(t) ||
//         (card.getAttribute('data-description') || '').toLowerCase().includes(t);

//       card.style.display = match ? '' : 'none';
//       card.classList.toggle('d-none', !match);
//     });

//     const visible = document.querySelectorAll('.blog-post-card:not(.d-none)');
//     let noMsg = document.getElementById('no-results-message');

//     if (visible.length === 0) {
//       if (!noMsg) {
//         noMsg = document.createElement('div');
//         noMsg.id        = 'no-results-message';
//         noMsg.className = 'col-12 text-center py-5';
//         noMsg.innerHTML = '<p class="lead">{{ blog_data.search.not_found }}</p>';
//         document.querySelector('.row.g-4')?.appendChild(noMsg);
//       }
//     } else {
//       noMsg?.remove();
//     }
//   }

//   // ---- DESKTOP SEARCH (sliding bar) -----
//   const searchInput    = document.getElementById('blog-search-input');
//   const btnOpen        = document.getElementById('search-btn');
//   const btnClose       = document.getElementById('navbar-search-close');
//   const searchBar      = document.getElementById('navbar-search-bar');
//   const searchDropdown = document.getElementById('navbar-search-dropdown');
//   const mainBlog       = document.querySelector('.main--blog');
//   const navbar         = document.querySelector('.navbar-default');
//   const brand          = document.querySelector('.navbar-default__brand');

//   if (searchBar && btnOpen) {
//     function positionSearchBar() {
//       if (!brand || !navbar) return;
//       const brandRect  = brand.getBoundingClientRect();
//       const navbarRect = navbar.getBoundingClientRect();
//       searchBar.style.left   = brandRect.right + 'px';
//       searchBar.style.height = navbarRect.height + 'px';
//       searchBar.style.top    = navbarRect.top + 'px';
//     }

//     function openSearch() {
//       positionSearchBar();
//       searchBar.classList.add('open');
//       searchDropdown?.classList.add('open');
//       if (mainBlog) mainBlog.style.setProperty('padding-top', '0px', 'important');
//       setTimeout(() => searchInput?.focus(), 25);
//     }

//     function closeSearch() {
//       searchBar.classList.remove('open');
//       searchDropdown?.classList.remove('open');
//       if (mainBlog) mainBlog.style.removeProperty('padding-top');
//       if (searchInput) {
//         searchInput.value = '';
//         filterPosts('');
//       }
//       btnOpen.focus();
//     }

//     btnOpen.addEventListener('click', openSearch);
//     btnClose?.addEventListener('click', closeSearch);

//     searchInput?.addEventListener('input', e => filterPosts(e.target.value));
//     searchInput?.addEventListener('keydown', e => {
//       if (e.key === 'Escape') closeSearch();
//       else if (e.key === 'Enter') {
//         e.preventDefault();
//         searchBar?.classList.remove('open');
//         searchDropdown?.classList.remove('open');
//         btnOpen?.focus();
//       }
//     });

//     window.addEventListener('resize', () => {
//       if (searchBar.classList.contains('open')) positionSearchBar();
//     });
//   }

//   // ---- MOBILE SEARCH (offcanvas) -----
//   const searchInputMobile = document.getElementById('blog-search-input-mobile');

//   if (searchInputMobile) {
//     searchInputMobile.addEventListener('input', e => filterPosts(e.target.value));

//     const mobileSearchOffcanvas = document.getElementById('nvSearchMobile');

//     searchInputMobile.addEventListener('keydown', e => {
//       if (e.key === 'Escape') {
//         // Escape with text → clear and close
//         searchInputMobile.value = '';
//         filterPosts('');
//         if (mobileSearchOffcanvas) {
//           const bsOffcanvas = bootstrap.Offcanvas.getInstance(mobileSearchOffcanvas);
//           bsOffcanvas?.hide();
//         }
//       } else if (e.key === 'Enter') {
//         e.preventDefault();
//         if (mobileSearchOffcanvas) {
//           const closeBtn = mobileSearchOffcanvas.querySelector('.btn-close, [data-bs-dismiss="offcanvas"], .menu-mobile__btn-close');
//           if (closeBtn) closeBtn.click();
//         }
//       }
//     });

//     // Auto-focus when offcanvas opens
//     mobileSearchOffcanvas?.addEventListener('shown.bs.offcanvas', () => {
//       searchInputMobile.focus();
//     });

//     // Clear filter only when offcanvas closes with an empty input
//     // (e.g. user closes via backdrop/button without searching)
//     mobileSearchOffcanvas?.addEventListener('hidden.bs.offcanvas', () => {
//       if (!searchInputMobile.value.trim()) {
//         filterPosts('');
//       }
//       // Don't reset the value: user may want to see the filtered results
//     });
//   }

// });

