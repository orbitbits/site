document.addEventListener("DOMContentLoaded", () => {
  const cards = Array.from(document.querySelectorAll(".blog-post-card"));
  const pageInput = document.getElementById("blog-page-search-input");
  const pageClear = document.getElementById("blog-page-search-clear");
  const resultCount = document.getElementById("blog-results-count");
  const noResults = document.getElementById("blog-no-results");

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

  function updateClearButton(term) {
    if (!pageClear) return;
    pageClear.hidden = term.length === 0;
  }

  function filterPosts(term) {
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

    updateClearButton(query);
  }

  function clearSearch() {
    if (pageInput) pageInput.value = "";
    filterPosts("");
    pageInput?.focus();
  }

  pageInput?.addEventListener("input", (event) => {
    filterPosts(event.target.value);
  });

  pageInput?.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      clearSearch();
    }
  });

  pageClear?.addEventListener("click", clearSearch);

  filterPosts("");
});
