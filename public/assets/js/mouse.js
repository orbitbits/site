document.addEventListener("DOMContentLoaded", () => {
  // Touch screens have no pointer to follow, and some people prefer less motion.
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!finePointer || reducedMotion) return;

  const snakeBits = document.getElementById("snake-bits");
  const snakeBitsExplosion = document.getElementById("snake-bits-explosion");
  const swarmBits = document.getElementById("swarm-bits");
  const BIT_COUNT = 25;
  const bits = [];

  if (snakeBits) {
    let mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    let trail = [];

    // cria os bits (divs fixos)
    for (let i = 0; i < BIT_COUNT; i++) {
      const el = document.createElement("div");
      el.className = "snake-bits";
      snakeBits.appendChild(el);

      bits.push({
        el,
        x: mouse.x,
        y: mouse.y,
        angle: 0,
      });
    }

    // guarda histórico do mouse
    window.addEventListener("mousemove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;

      trail.unshift({ x: mouse.x, y: mouse.y });
      if (trail.length > BIT_COUNT * 2) trail.pop();
    });

    // animação
    function animate() {
      for (let i = 0; i < bits.length; i++) {
        const target = trail[i * 2] || mouse;

        // LERP (suavização)
        bits[i].x += (target.x - bits[i].x) * 0.18;
        bits[i].y += (target.y - bits[i].y) * 0.18;

        // rotação suave
        bits[i].angle += 0.8;

        bits[i].el.style.transform =
          `translate3d(${bits[i].x}px, ${bits[i].y}px, 0) rotate(${bits[i].angle}deg)`;

        // fade progressivo
        bits[i].el.style.opacity = 1 - i / BIT_COUNT;
      }

      requestAnimationFrame(animate);
    }

    animate();
  } else if (snakeBitsExplosion) {
    let mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    let trail = [];

    // partículas de explosão
    let explosions = [];

    // cria bits do rastro
    for (let i = 0; i < BIT_COUNT; i++) {
      const el = document.createElement("div");
      el.className = "snake-bits";
      snakeBitsExplosion.appendChild(el);

      bits.push({
        el,
        x: mouse.x,
        y: mouse.y,
        angle: 0,
      });
    }

    // movimento do mouse
    window.addEventListener("mousemove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;

      trail.unshift({ x: mouse.x, y: mouse.y });
      if (trail.length > BIT_COUNT * 2) trail.pop();
    });

    // clique = explosão
    window.addEventListener("click", (e) => {
      createExplosion(e.clientX, e.clientY);
    });

    function createExplosion(x, y) {
      const COUNT = 40;

      for (let i = 0; i < COUNT; i++) {
        const el = document.createElement("div");
        el.className = "snake-bits";
        snakeBitsExplosion.appendChild(el);

        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 4 + 1;

        explosions.push({
          el,
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 60,
          angle: Math.random() * 360,
        });
      }
    }

    // animação
    function animate() {
      // ===== RASTRO =====
      for (let i = 0; i < bits.length; i++) {
        const target = trail[i * 2] || mouse;

        bits[i].x += (target.x - bits[i].x) * 0.18;
        bits[i].y += (target.y - bits[i].y) * 0.18;
        bits[i].angle += 0.8;

        bits[i].el.style.transform =
          `translate3d(${bits[i].x}px, ${bits[i].y}px, 0) rotate(${bits[i].angle}deg)`;

        bits[i].el.style.opacity = 1 - i / BIT_COUNT;
      }

      // ===== EXPLOSÕES =====
      for (let i = explosions.length - 1; i >= 0; i--) {
        const p = explosions[i];

        // movimento
        p.x += p.vx;
        p.y += p.vy;

        // desaceleração
        p.vx *= 0.96;
        p.vy *= 0.96;

        p.life--;
        p.angle += 4;

        p.el.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) rotate(${p.angle}deg)`;

        p.el.style.opacity = p.life / 60;

        // remove quando acaba
        if (p.life <= 0) {
          p.el.remove();
          explosions.splice(i, 1);
        }
      }

      requestAnimationFrame(animate);
    }

    animate();
  } else if (swarmBits) {
    const bitCount = window.innerWidth < 1200 ? 20 : 32;

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.35;
    let leaderX = targetX;
    let leaderY = targetY;

    const random = (min, max) => Math.random() * (max - min) + min;

    // cria os bits
    for (let i = 0; i < bitCount; i++) {
      const bit = document.createElement("div");
      bit.className = "swarm-bits";

      const baseRadius = random(14, 86);
      const size = random(6, 14);
      const phase = random(0, Math.PI * 2);
      const speed = random(0.8, 2.4);
      const lag = random(0.08, 0.2);
      const wobble = random(0.4, 1.4);

      bit.style.setProperty("--bit-size", `${size}px`);
      bit.style.setProperty("--bit-opacity", random(0.25, 0.65));
      bit.style.setProperty("--bit-rotate", `${random(0, 65)}deg`);

      swarmBits.appendChild(bit);

      bits.push({
        el: bit,
        x: targetX,
        y: targetY,
        phase,
        speed,
        lag,
        baseRadius,
        wobble,
      });
    }

    // mouse move
    window.addEventListener("mousemove", (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
    });

    // animação REAL do seu efeito
    function animate(time) {
      const seconds = time * 0.001;

      // leader segue o mouse com suavidade
      leaderX += (targetX - leaderX) * 0.14;
      leaderY += (targetY - leaderY) * 0.14;

      for (const bit of bits) {
        const wave = seconds * bit.speed + bit.phase;

        const radiusX = bit.baseRadius * (1 + Math.sin(wave * 0.8) * 0.18);

        const radiusY = bit.baseRadius * 0.65 * bit.wobble;

        const tx = leaderX + Math.cos(wave) * radiusX;
        const ty = leaderY + Math.sin(wave * 1.15) * radiusY;

        bit.x += (tx - bit.x) * bit.lag;
        bit.y += (ty - bit.y) * bit.lag;

        bit.el.style.transform = `translate3d(${bit.x}px, ${bit.y}px, 0) rotate(${wave * 30}deg)`;
      }

      requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);
  }
});
