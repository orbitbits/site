document.addEventListener("DOMContentLoaded", () => {
  const cards = Array.from(document.querySelectorAll(".blog-post-card"));
  const pageInput = document.getElementById("blog-page-search-input");
  const pageClear = document.getElementById("blog-page-search-clear");
  const desktopInput = document.getElementById("blog-search-input");
  const mobileInput = document.getElementById("blog-search-input-mobile");
  const resultCount = document.getElementById("blog-results-count");
  const noResults = document.getElementById("blog-no-results");
  const searchButton = document.getElementById("search-btn");
  const closeButton = document.getElementById("navbar-search-close");
  const searchBar = document.getElementById("navbar-search-bar");
  const searchDropdown = document.getElementById("navbar-search-dropdown");
  const navbar = document.querySelector(".navbar-default");
  const brand = document.querySelector(".navbar-default__brand-logo");
  const mobileSearchOffcanvas = document.getElementById("nvSearchMobile");
  const searchInputs = [pageInput, desktopInput, mobileInput].filter(Boolean);

  function normalize(value) {
    return value.toLowerCase().trim();
  }

  function cardText(card) {
    return [
      card.dataset.title || "",
      card.dataset.tags || "",
      card.dataset.description || ""
    ].join(" ");
  }

  function resultLabel(count) {
    return count === 1 ? "1 article" : `${count} articles`;
  }

  function syncInputs(term, source) {
    searchInputs.forEach((input) => {
      if (input !== source) input.value = term;
    });
  }

  function updateClearButton(term) {
    if (!pageClear) return;
    pageClear.hidden = term.length === 0;
  }

  function filterPosts(term, source) {
    const query = normalize(term);
    let visibleCount = 0;

    cards.forEach((card) => {
      const matches = query.length === 0 || cardText(card).includes(query);
      card.hidden = !matches;
      card.classList.toggle("d-none", !matches);
      if (matches) visibleCount += 1;
    });

    if (resultCount) resultCount.textContent = resultLabel(visibleCount);
    if (noResults) noResults.hidden = visibleCount !== 0;

    syncInputs(term, source);
    updateClearButton(query);
  }

  function positionSearchBar() {
    if (!searchBar || !brand || !navbar) return;
    const brandRect = brand.getBoundingClientRect();
    const navbarRect = navbar.getBoundingClientRect();
    searchBar.style.left = `${Math.max(brandRect.right, 0)}px`;
    searchBar.style.height = `${navbarRect.height}px`;
    searchBar.style.top = `${navbarRect.top}px`;
  }

  function openDesktopSearch() {
    if (!searchBar) return;
    positionSearchBar();
    searchBar.classList.add("open");
    searchDropdown?.classList.add("open");
    window.setTimeout(() => desktopInput?.focus(), 25);
  }

  function closeDesktopSearch({ clear = false } = {}) {
    searchBar?.classList.remove("open");
    searchDropdown?.classList.remove("open");
    if (clear) filterPosts("", desktopInput);
    searchButton?.focus();
  }

  searchInputs.forEach((input) => {
    input.addEventListener("input", (event) => {
      filterPosts(event.target.value, event.target);
    });

    input.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;

      event.preventDefault();
      filterPosts("", input);

      if (input === desktopInput) closeDesktopSearch();
      if (input === mobileInput && window.bootstrap && mobileSearchOffcanvas) {
        window.bootstrap.Offcanvas.getInstance(mobileSearchOffcanvas)?.hide();
      }
    });
  });

  pageClear?.addEventListener("click", () => {
    filterPosts("", pageInput);
    pageInput?.focus();
  });

  searchButton?.addEventListener("click", openDesktopSearch);
  closeButton?.addEventListener("click", () => closeDesktopSearch());

  desktopInput?.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      closeDesktopSearch();
    }
  });

  mobileInput?.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      mobileSearchOffcanvas
        ?.querySelector("[data-bs-dismiss='offcanvas'], .menu-mobile__btn-close")
        ?.click();
    }
  });

  mobileSearchOffcanvas?.addEventListener("shown.bs.offcanvas", () => {
    mobileInput?.focus();
  });

  window.addEventListener("resize", () => {
    if (searchBar?.classList.contains("open")) positionSearchBar();
  });

  filterPosts("", pageInput);
});
