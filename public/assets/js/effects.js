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

  const CarouselEl = document.querySelector("#FeaturedCarousel");

  if (CarouselEl && window.bootstrap?.Carousel) {
    window.bootstrap.Carousel.getOrCreateInstance(CarouselEl, {
      interval: reduceEffects ? false : 5200,
      ride: reduceEffects ? false : "carousel",
      pause: "hover",
      touch: true,
      wrap: true,
    });
  }

  // ================= REVEAL ON SCROLL =================

  //  Mode data-reveal
  let revealElements = Array.from(document.querySelectorAll("[data-reveal]"));

  if (!revealElements.length) {
    const fallback = document.querySelectorAll(
      "main section, .legal-card",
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

  //  Mode class
  const reveals = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }});
  }, { threshold: 0.12 });
  reveals.forEach(el => io.observe(el));

  // // Parallax in elements on scroll
  // // E.g:
  // const parallaxEls = document.querySelectorAll("[data-parallax]");
  // const observer = new IntersectionObserver(
  //   (entries) => {
  //     entries.forEach((entry) => {
  //       if (entry.isIntersecting) {
  //         entry.target.classList.add("is-visible");
  //       }
  //     });
  //   },
  //   { threshold: 0.14 },
  // );

  // let ticking = false;
  // const prefersReduced = window.matchMedia(
  //   "(prefers-reduced-motion: reduce)",
  // ).matches;
  // const isMobile = window.matchMedia("(max-width: 991.98px)").matches;
  // const disableParallax = prefersReduced || isMobile;

  // function onScroll() {
  //   if (disableParallax) return;
  //   if (ticking) return;

  //   window.requestAnimationFrame(() => {
  //     const y = window.scrollY;
  //     parallaxEls.forEach((el) => {
  //       const ratio = Number(el.dataset.parallax || 0.16);
  //       const movement = y * ratio;
  //       el.style.transform = `translate3d(0, ${movement}px, 0)`;
  //     });
  //     ticking = false;
  //   });

  //   ticking = true;
  // }

  // if (!disableParallax) {
  //   window.addEventListener("scroll", onScroll, { passive: true });
  //   onScroll();
  // } else {
  //   parallaxEls.forEach((el) => {
  //     el.style.transform = "translate3d(0, 0, 0)";
  //   });
  // }

  // ================= NAVBAR STATE =================

  const navbar = document.querySelector(".navbar-default");

  if (navbar && ["home", "about", "blog", "products"].includes(document.body.dataset.key)) {
    const updateNavbar = () =>
      navbar.classList.toggle("navbar-scrolled", window.scrollY > 24);

    window.addEventListener("scroll", updateNavbar, { passive: true });
    updateNavbar();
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
