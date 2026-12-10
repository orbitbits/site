// Search and product filter of /blog/. The featured article is shown only while
// nothing is filtered; otherwise it joins the list like any other result.
document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("blog-search");
  const clear = document.getElementById("blog-search-clear");
  const reset = document.getElementById("blog-reset");
  const featured = document.getElementById("blog-featured");
  const archive = document.getElementById("blog-archive");
  const title = document.getElementById("archive-title");
  const count = document.getElementById("blog-count");
  const empty = document.getElementById("blog-empty");
  const entries = Array.from(document.querySelectorAll(".blog__entry"));
  const filters = Array.from(document.querySelectorAll("[data-filter]"));
  if (!input || !archive) return;

  let product = "";

  function render() {
    const query = input.value.toLowerCase().trim();
    const filtering = query !== "" || product !== "";
    let matches = 0;
    let listed = 0;

    entries.forEach((entry) => {
      const match =
        entry.dataset.search.includes(query) &&
        (product === "" || entry.dataset.topic === product);
      const show = match && (filtering || !entry.hasAttribute("data-featured"));
      entry.hidden = !show;
      if (match) matches += 1;
      if (show) listed += 1;
    });

    if (featured) featured.hidden = filtering;
    archive.hidden = !filtering && listed === 0;
    title.textContent = window.obT(filtering ? "Results" : "More articles");
    count.textContent = matches === 1 ? window.obT("1 article") : window.obT("{n} articles", { n: matches });
    empty.hidden = matches !== 0;
    clear.hidden = input.value === "";
  }

  function setProduct(value) {
    product = value;
    filters.forEach((button) =>
      button.setAttribute("aria-pressed", String(button.dataset.filter === value)),
    );
  }

  function clearSearch() {
    input.value = "";
    render();
    input.focus();
  }

  input.addEventListener("input", render);
  input.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    event.preventDefault();
    clearSearch();
  });
  clear.addEventListener("click", clearSearch);

  reset.addEventListener("click", () => {
    setProduct("");
    clearSearch();
  });

  filters.forEach((button) =>
    button.addEventListener("click", () => {
      setProduct(button.dataset.filter);
      render();
    }),
  );

  document.querySelectorAll("[data-tag]").forEach((button) =>
    button.addEventListener("click", () => {
      input.value = button.dataset.tag;
      render();
      input.focus();
      input.scrollIntoView({ block: "center" });
    }),
  );

  render();
});
