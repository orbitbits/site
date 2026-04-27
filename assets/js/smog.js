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

	/* ── Terminal animation ── */
	const lines = [
		{ type: 'prompt', cmd: 'smog --trash' },
		{ type: 'out', text: 'smog — Secure File Deletion' },
		{ type: 'out', text: 'Scanning trash directories...' },
		{ type: 'out', text: 'Found: /home/user/.local/share/Trash/files' },
		{ type: 'out', text: 'Files to smog: 4' },
		{ type: 'blank' },
		{ type: 'out', text: 'smog: secret_document.pdf  ████████ 3/3', cls: 'success' },
		{ type: 'out', text: 'smog: private_photo.jpg     ████████ 3/3', cls: 'success' },
		{ type: 'out', text: 'smog: old_backup.tar.gz     ████████ 3/3', cls: 'success' },
		{ type: 'out', text: 'smog: notes.txt             ████████ 3/3', cls: 'success' },
		{ type: 'blank' },
		{ type: 'out', text: '✓ 4 files securely deleted. No traces.', cls: 'success' },
		{ type: 'prompt', cmd: '_', cursor: true },
	];

	const tb = document.getElementById('terminalBody');
	let li = 0;
	function typeNextLine() {
		if (li >= lines.length) { setTimeout(() => { tb.innerHTML = ''; li = 0; typeNextLine(); }, 3000); return; }
		const l = lines[li++];
		const div = document.createElement('div');
		div.className = 't-line';
		if (l.type === 'prompt') {
			div.innerHTML = `<span class="t-prompt">$</span><span class="t-cmd"> ${l.cmd}${l.cursor ? '<span class="t-cursor-blink"></span>' : ''}</span>`;
		} else if (l.type === 'blank') {
			div.innerHTML = '&nbsp;';
		} else {
			div.innerHTML = `<span class="t-out ${l.cls === 'success' ? 't-success' : ''}">${l.text}</span>`;
		}
		tb.appendChild(div);
		tb.scrollTop = tb.scrollHeight;
		setTimeout(typeNextLine, l.type === 'blank' ? 120 : l.type === 'prompt' ? 300 : 200);
	}
	setTimeout(typeNextLine, 800);

	/* ── Shred visual cycling ── */
	const files = ['sf1', 'sf2', 'sf3', 'sf4'];
	let fi = 0;
	function cycleShred() {
		const prev = document.getElementById(files[fi]);
		if (prev) { prev.classList.remove('active'); prev.classList.add('shredded'); }
		fi = (fi + 1) % files.length;
		if (fi === 0) {
			setTimeout(() => {
				files.forEach(id => {
					const el = document.getElementById(id);
					if (el) { el.classList.remove('shredded', 'active'); }
				});
				document.getElementById(files[0]).classList.add('active');
				setTimeout(cycleShred, 1400);
			}, 1800);
			return;
		}
		const curr = document.getElementById(files[fi]);
		if (curr) curr.classList.add('active');
		setTimeout(cycleShred, 1400);
	}
	setTimeout(cycleShred, 1400);

	/* ── OS Tab / Install ── */
	const cmds = {
		linux:     'bash &lt;(curl -fsSL {{ url_full }}/smog/installer/linux.sh)',
		source:    'git clone https://github.com/evolvbits/smog.git && cd smog && cargo build --release',
		uninstall: 'bash &lt;(curl -fsSL {{ url_full }}/smog/installer/linux.sh) --uninstall',
	};

	function setOS(os, btn) {
		document.querySelectorAll('.os-tab').forEach(b => b.classList.remove('active'));
		btn.classList.add('active');
		 document.querySelector('#installSH .command').innerHTML = cmds[os];
	}

  document.querySelectorAll('.os-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      const os = btn.dataset.os;
      setOS(os, btn);
    });
  });

	/* ── Button copy commands ── */
	document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.target;
      const text = document.querySelector(`#${targetId} .command`).textContent;

      navigator.clipboard.writeText(text).catch(() => {});

      btn.textContent = 'Copied!';
      btn.classList.add('copied');

      setTimeout(() => {
        btn.textContent = 'Copy';
        btn.classList.remove('copied');
      }, 2000);
    });
  });

});
