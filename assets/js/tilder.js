---
---

{% include assign.liquid %}

document.addEventListener("DOMContentLoaded", () => {

  /* ── Scroll handling (Optimized) ── */
  const nav = document.getElementById('mainNav');
  const heroBg   = document.getElementById('heroBg');
  const heroGrid = document.getElementById('heroGrid');
  let ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        const y = window.scrollY;
        if (nav) nav.classList.toggle('scrolled', y > 40);
        if (heroBg)   heroBg.style.transform   = `translateY(${y * 0.35}px)`;
        if (heroGrid) heroGrid.style.transform  = `translateY(${y * 0.18}px)`;
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  /* ── Reveal on scroll ── */
  const reveals = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }});
  }, { threshold: 0.12 });
  reveals.forEach(el => io.observe(el));

  /* ── OS Tab / Install ── */
  const cmds = {
    linux:     'curl -fsSL https://evolvbits.github.io/tilder/linux.sh | sh',
    source:    'cargo build --release',
    uninstall: 'curl -fsSL https://evolvbits.github.io/tilder/linux.sh  | sh -s -- --uninstall',
  };

  function setOS(os, btn) {
    document.querySelectorAll('.os-tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('installCode').innerHTML = cmds[os];
  }

  document.querySelectorAll('.os-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      const os = btn.dataset.os;
      setOS(os, btn);
    });
  });

  /* ── Button copy commands ── */
  function copyInstall() {
    const text = document.getElementById('installCode').textContent;
    navigator.clipboard.writeText(text).catch(() => {});
    const btn = document.getElementById('copyBtn');
    btn.textContent = 'Copied!';
    btn.classList.add('copied');
    setTimeout(() => { btn.textContent = 'Copy'; btn.classList.remove('copied'); }, 2000);
  }

  const copyBtn = document.getElementById('copyBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      copyInstall();
    });
  }


  // Files
  // const pre_code_block = {
  // "tilder-example": `<span class="text--info">files:</span>
  // - path: .config/nvim
  //   type: directory
  // - path: .bashrc
  //   source: repo:bashrc
  // - path: .ssh/keys
  //   type: private
  //   perms: "0600"`
  // };
    const pre_code_block = {
  "tilder-example": `[core]
repo = "~/.dotfiles"

[git]
auto_commit = true`
  };

  document.querySelectorAll('.code-block').forEach(el => {
    el.innerHTML = pre_code_block[el.dataset.code];
  });

});
