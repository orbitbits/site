document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  const isMobile = window.matchMedia("(max-width: 991.98px)").matches;
  const connection =
    navigator.connection ||
    navigator.mozConnection ||
    navigator.webkitConnection;

  const saveData = Boolean(connection?.saveData);
  const slowNetwork = ["slow-2g", "2g", "3g"].includes(
    connection?.effectiveType || "",
  );

  const lowCpu = Boolean(
    navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4,
  );

  const lowMem = Boolean(
    navigator.deviceMemory && navigator.deviceMemory <= 4,
  );

  const reduceEffects =
    prefersReducedMotion ||
    isMobile ||
    saveData ||
    slowNetwork ||
    lowCpu ||
    lowMem;

  if (reduceEffects) {
    document.body.classList.add("effects-lite");
  }

  const homeCarouselEl = document.querySelector("#homeFeaturedCarousel");

  if (homeCarouselEl && window.bootstrap?.Carousel) {
    window.bootstrap.Carousel.getOrCreateInstance(homeCarouselEl, {
      interval: reduceEffects ? false : 5200,
      ride: reduceEffects ? false : "carousel",
      pause: "hover",
      touch: true,
      wrap: true,
    });
  }

  // ================= REVEAL ON SCROLL =================

  let revealElements = Array.from(document.querySelectorAll("[data-reveal]"));

  if (!revealElements.length) {
    const fallback = document.querySelectorAll(
      "main section, .legal-card, .legal-context__article",
    );
    fallback.forEach((el) => el.setAttribute("data-reveal", ""));
    revealElements = Array.from(document.querySelectorAll("[data-reveal]"));
  }

  revealElements.forEach((el, index) => {
    const delay = Math.min(index * 45, 240);
    el.style.setProperty("--reveal-delay", `${delay}ms`);
  });

  if (prefersReducedMotion) {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  } else {
    document.body.classList.add("reveal-ready");

    const observer = new IntersectionObserver(
      (entries, instance) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            instance.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -8% 0px",
      },
    );

    revealElements.forEach((el) => observer.observe(el));
  }

  // ================= CUBE PARALLAX =================

  const cubeCluster = document.querySelector("[data-cube-cluster]");

  if (cubeCluster && !reduceEffects) {
    let scrollFrame = null;
    let latestScrollY = window.scrollY || 0;

    const renderClusterParallax = () => {
      const offsetY = latestScrollY * 0.12;

      cubeCluster.style.transform = `translate3d(0, ${offsetY.toFixed(2)}px, 0)`;

      scrollFrame = null;
    };

    const scheduleClusterParallax = () => {
      if (scrollFrame !== null) return;
      scrollFrame = window.requestAnimationFrame(renderClusterParallax);
    };

    window.addEventListener(
      "scroll",
      () => {
        latestScrollY = window.scrollY || 0;
        scheduleClusterParallax();
      },
      { passive: true },
    );

    renderClusterParallax();
  }
});
