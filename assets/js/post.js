document.addEventListener('DOMContentLoaded', function() {
  // --- Particle Settings for Hero Abstract ---
  const heroAbstract = document.querySelector('.post__hero-abstract');
  if (heroAbstract && !heroAbstract.querySelector('.cube-cluster')) {
    const canvas = document.createElement('canvas');
    canvas.id = 'hero-canvas';
    heroAbstract.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    let width, height;
    let particles = [];
    const particleCount = 130;

    function initParticles() {
      width = heroAbstract.clientWidth;
      height = heroAbstract.clientHeight;
      canvas.width = width;
      canvas.height = height;
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.8,
          vy: (Math.random() - 0.5) * 0.8,
          size: Math.floor(Math.random() * 5) + 3,
          filled: Math.random() > 0.5,
          bit: Math.random() > 0.5 ? '0' : '1',
          showText: Math.random() > 0.4
        });
      }
    }

    function animateParticles() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        let p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;

        // Change bits randomly sometimes
        if (Math.random() < 0.005) p.bit = p.bit === '0' ? '1' : '0';

        // color bits
        ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.3)';
        ctx.lineWidth = 1;

        if (p.showText) {
          ctx.font = `${p.size * 3}px monospace`;
          ctx.fillText(p.bit, p.x, p.y + p.size);
        } else {
          if (p.filled) {
            ctx.fillRect(p.x, p.y, p.size, p.size);
          } else {
            ctx.strokeRect(p.x, p.y, p.size, p.size);
          }
        }
      }
      requestAnimationFrame(animateParticles);
    }

    initParticles();
    animateParticles();

    window.addEventListener('resize', () => {
      initParticles();
    });
  }

  // --- Paper Fold / Curvature Effect ---
  const article = document.querySelector('.post__article');
  const navbar = document.querySelector('.navbar--post');

  function updateNavbarSurface() {
    if (!heroAbstract || !navbar) return;
    const heroBottom = heroAbstract.getBoundingClientRect().bottom;
    navbar.classList.toggle('navbar--post-solid', heroBottom <= navbar.offsetHeight);
  }

  updateNavbarSurface();
  window.addEventListener('scroll', updateNavbarSurface, { passive: true });
  window.addEventListener('resize', updateNavbarSurface);

  if (article) {
    // Inject the simulated slit shadow
    const slitShadow = document.createElement('div');
    // slitShadow.id = 'article-slit-shadow';
    slitShadow.style.position = 'fixed';
    slitShadow.style.height = '15px';
    slitShadow.style.background = 'linear-gradient(to bottom, rgba(0,0,0,0.15), transparent)';
    slitShadow.style.pointerEvents = 'none';
    slitShadow.style.zIndex = '2049';
    slitShadow.style.opacity = '0';
    slitShadow.style.transition = 'opacity 0.3s ease';
    slitShadow.style.borderTopLeftRadius = '20px';
    slitShadow.style.borderTopRightRadius = '20px';
    document.body.appendChild(slitShadow);

    // const updateSlitShadow = (navHeight) => {
    //   const rect = article.getBoundingClientRect();
    //   slitShadow.style.width = rect.width + 'px';
    //   slitShadow.style.left = rect.left + 'px';
    //   slitShadow.style.top = navHeight + 'px';
    // };

    window.addEventListener('scroll', () => {
      const navHeight = navbar ? navbar.offsetHeight : 70;
      // updateSlitShadow(navHeight);

      const rect = article.getBoundingClientRect();
      // If the top of the article is within 30px of the navbar bottom
      if (rect.top <= navHeight + 30) {
        article.classList.add('paper-folding');
        slitShadow.style.opacity = '1';
      } else {
        article.classList.remove('paper-folding');
        slitShadow.style.opacity = '0';
      }
    });

    // window.addEventListener('resize', () => {
    //   if (article.classList.contains('paper-folding')) {
    //     const navHeight = navbar ? navbar.offsetHeight : 70;
    //     updateSlitShadow(navHeight);
    //   }
    // });
  }

  // --- Related Posts Carousel ---
  const relatedCarousel = document.getElementById('related-carousel');
  const dotsContainer = document.getElementById('related-dots');

  if (relatedCarousel && dotsContainer) {
    const cards = relatedCarousel.querySelectorAll('.posts__related-card-link');

    function setupDots() {
      dotsContainer.innerHTML = '';
      const containerWidth = relatedCarousel.clientWidth;
      const scrollWidth = relatedCarousel.scrollWidth;

      // If no scrolling is needed, hide dots
      if (scrollWidth <= containerWidth) return;

      const cardWidth = cards.length > 0 ? (cards[0].offsetWidth + 20) : 340;
      const itemsPerPage = Math.max(1, Math.floor(containerWidth / cardWidth));
      const totalPages = Math.ceil(cards.length / itemsPerPage);

      let activeIndex = Math.round(relatedCarousel.scrollLeft / (itemsPerPage * cardWidth));
      if (activeIndex >= totalPages) activeIndex = totalPages - 1;

      for (let i = 0; i < totalPages; i++) {
        const dot = document.createElement('button');
        dot.setAttribute('aria-label', `Go to page ${i + 1}`);
        if (i === activeIndex) dot.classList.add('active');

        dot.addEventListener('click', () => {
          const targetCardIndex = i * itemsPerPage;
          if (cards[targetCardIndex]) {
            const cardLeft = cards[targetCardIndex].offsetLeft - relatedCarousel.offsetLeft;
            relatedCarousel.scrollTo({ left: cardLeft, behavior: 'smooth' });
          }
        });

        dotsContainer.appendChild(dot);
      }
    }

    relatedCarousel.addEventListener('scroll', () => {
      const containerWidth = relatedCarousel.clientWidth;
      const scrollWidth = relatedCarousel.scrollWidth;
      if (scrollWidth <= containerWidth) return;

      const cardWidth = cards.length > 0 ? (cards[0].offsetWidth + 20) : 340;
      const itemsPerPage = Math.max(1, Math.floor(containerWidth / cardWidth));
      const totalPages = Math.ceil(cards.length / itemsPerPage);

      let activeIdx = Math.round(relatedCarousel.scrollLeft / (itemsPerPage * cardWidth));

      // If we hit the absolute end
      if (relatedCarousel.scrollLeft + containerWidth >= scrollWidth - 10) {
        activeIdx = totalPages - 1;
      }
      if (activeIdx >= totalPages) activeIdx = totalPages - 1;

      // Update DOM
      const dots = dotsContainer.querySelectorAll('button');
      // Update dots if total pages changed without resize event firing (e.g. late layout updates)
      if (dots.length !== totalPages) {
        setupDots();
        return;
      }

      dots.forEach((dot, idx) => {
        if (idx === activeIdx) dot.classList.add('active');
        else dot.classList.remove('active');
      });
    });

    // We wait a tiny bit to ensure DOM elements are fully painted before reading layout widths
    setTimeout(setupDots, 100);
    window.addEventListener('resize', setupDots);

    let isDown = false;
    let startX;
    let scrollLeft;

    relatedCarousel.addEventListener('mousedown', (e) => {
      isDown = true;
      startX = e.pageX - relatedCarousel.offsetLeft;
      scrollLeft = relatedCarousel.scrollLeft;
    });
    relatedCarousel.addEventListener('mouseleave', () => {
      isDown = false;
    });
    relatedCarousel.addEventListener('mouseup', () => {
      isDown = false;
    });
    relatedCarousel.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - relatedCarousel.offsetLeft;
      const walk = (x - startX) * 2;
      relatedCarousel.scrollLeft = scrollLeft - walk;
    });
  }

});
