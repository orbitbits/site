// Behaviour of blog articles: reading progress, table of contents, code and
// link copying. Runs after global.js, which wraps the code blocks.
document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector("[data-article-header]");
  const content = document.querySelector("[data-article-content]");
  if (!header || !content) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const navbar = document.querySelector(".navbar-default");
  const progress = document.querySelector("[data-progress]");
  const trail = document.getElementById("snake-bits");

  // ----- Scroll state: progress, navbar and pointer trail -----
  let frame = null;

  function update() {
    frame = null;
    const box = content.getBoundingClientRect();
    const distance = box.height - window.innerHeight * 0.6;
    const read = distance > 0 ? (window.innerHeight * 0.4 - box.top) / distance : box.top < 0 ? 1 : 0;
    if (progress) progress.style.transform = `scaleX(${Math.min(1, Math.max(0, read))})`;
    navbar?.classList.toggle("navbar-scrolled", window.scrollY > 24);
    // The pointer trail belongs to the header; it must not cross the text.
    if (trail) trail.style.visibility = header.getBoundingClientRect().bottom > 160 ? "" : "hidden";
  }

  const schedule = () => (frame ??= window.requestAnimationFrame(update));
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  update();

  // ----- Table of contents -----
  const toc = document.querySelector("[data-toc]");

  if (toc) {
    const toggle = toc.querySelector("[data-toc-toggle]");
    const links = Array.from(toc.querySelectorAll("a"));
    const targets = links.map((link) => document.getElementById(decodeURIComponent(link.hash.slice(1))));

    const setOpen = (open) => toggle.setAttribute("aria-expanded", String(open));
    toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));

    links.forEach((link, index) =>
      link.addEventListener("click", (event) => {
        const target = targets[index];
        if (!target) return;
        event.preventDefault();
        setOpen(false);
        target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
        history.pushState(null, "", link.hash);
        target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      }),
    );

    // The active section is the last heading above the upper third of the screen.
    function highlight() {
      let active = 0;
      targets.forEach((target, index) => {
        if (target && target.getBoundingClientRect().top <= window.innerHeight * 0.3) active = index;
      });
      links.forEach((link, index) => {
        if (index === active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    }

    const observer = new IntersectionObserver(highlight, { rootMargin: "0px 0px -70% 0px", threshold: [0, 1] });
    targets.forEach((target) => target && observer.observe(target));
    window.addEventListener("scrollend", highlight, { passive: true });
    highlight();
  }

  // ----- Copying -----
  async function copy(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Clipboard API unavailable or denied: fall back to a hidden selection.
      const field = document.createElement("textarea");
      field.value = text;
      field.setAttribute("readonly", "");
      field.style.cssText = "position:fixed;opacity:0";
      document.body.appendChild(field);
      field.select();
      const done = document.execCommand("copy");
      field.remove();
      return done;
    }
  }

  const NAMES = { shell: "Shell", sh: "Shell", bash: "Bash", batch: "Batch", toml: "TOML", json: "JSON", yaml: "YAML", rust: "Rust", plaintext: "Text" };

  content.querySelectorAll(".code-block__container").forEach((block) => {
    const wrapper = block.closest("[class*='language-']");
    const language = /language-([\w-]+)/.exec(wrapper?.className ?? "")?.[1] ?? "plaintext";
    const bar = block.querySelector(".code-block__header");
    const pre = block.querySelector("pre");
    if (!bar || !pre) return;

    const label = document.createElement("span");
    label.textContent = NAMES[language] ?? language;
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = window.obT("Copy");
    const status = document.createElement("span");
    status.className = "visually-hidden";
    status.setAttribute("role", "status");
    bar.append(label, button, status);
    pre.tabIndex = 0;

    button.addEventListener("click", async () => {
      const done = await copy(pre.innerText.trimEnd());
      button.textContent = window.obT(done ? "Copied" : "Select and copy");
      status.textContent = window.obT(done ? "Code copied to clipboard" : "Copy failed. Select the code and copy it manually.");
      setTimeout(() => {
        button.textContent = window.obT("Copy");
        status.textContent = "";
      }, 2500);
    });
  });

  // Wide tables scroll inside their own box.
  content.querySelectorAll("table").forEach((table) => {
    const box = document.createElement("div");
    box.className = "article__table";
    box.tabIndex = 0;
    table.replaceWith(box);
    box.appendChild(table);
  });

  // ----- Share actions -----
  const share = document.querySelector("[data-share]");

  if (share) {
    const status = share.querySelector("[data-share-status]");
    const copyLink = share.querySelector("[data-copy-link]");
    const nativeShare = share.querySelector("[data-native-share]");

    copyLink.hidden = false;
    copyLink.addEventListener("click", async () => {
      const done = await copy(share.dataset.url);
      status.textContent = window.obT(done ? "Link copied" : "Could not copy the link");
      setTimeout(() => (status.textContent = ""), 2500);
    });

    if (navigator.share) {
      nativeShare.hidden = false;
      nativeShare.addEventListener("click", () => {
        // Closing the share sheet rejects the promise; there is nothing to report.
        navigator.share({ title: share.dataset.title, url: share.dataset.url }).catch(() => {});
      });
    }
  }

  // A broken portrait leaves the monogram behind it.
  document.querySelectorAll("[data-portrait]").forEach((image) => {
    const drop = () => image.remove();
    if (image.complete && !image.naturalWidth) drop();
    else image.addEventListener("error", drop);
  });
});
