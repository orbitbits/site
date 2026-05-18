---
---

{% include assign.liquid %}

document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const nav = document.getElementById("mainNav");
  const heroBg = document.getElementById("heroBg");
  const heroGrid = document.getElementById("heroGrid");
  let ticking = false;

  window.addEventListener(
    "scroll",
    () => {
      if (ticking) {
        return;
      }

      window.requestAnimationFrame(() => {
        const y = window.scrollY;

        if (nav) {
          nav.classList.toggle("scrolled", y > 40);
        }

        if (!prefersReducedMotion) {
          if (heroBg) {
            heroBg.style.transform = `translate3d(0, ${y * 0.16}px, 0)`;
          }

          if (heroGrid) {
            heroGrid.style.transform = `translate3d(0, ${y * 0.08}px, 0)`;
          }
        }

        ticking = false;
      });

      ticking = true;
    },
    { passive: true },
  );

  const reveals = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.12 },
  );

  reveals.forEach((element) => revealObserver.observe(element));

  const installCommands = {
    "linux-install":   "curl -fsSL https://evolvbits.github.io/tilder/linux.sh | sh",
    "linux-uninstall": "curl -fsSL https://evolvbits.github.io/tilder/linux.sh | sh -s -- --uninstall",
    "macos-install":   "curl -fsSL https://evolvbits.github.io/tilder/macos.sh | sh",
    "macos-uninstall": "curl -fsSL https://evolvbits.github.io/tilder/macos.sh | sh -s -- --uninstall",
  };

  document.querySelectorAll(".tab-pane").forEach((panel) => {
    const osTabs = panel.querySelectorAll(".os-tab");
    const installCode = panel.querySelector(".install-code");
    const copyBtn = panel.querySelector(".copy-btn");

    osTabs.forEach((button) => {
      button.addEventListener("click", () => {
        osTabs.forEach((tab) => tab.classList.remove("active"));
        button.classList.add("active");

        if (installCode) {
          installCode.textContent = installCommands[button.dataset.os] ?? "";
        }
      });
    });

    if (copyBtn && installCode) {
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(installCode.textContent);
        } catch {
          return;
        }

        const label = copyBtn.querySelector("span");
        copyBtn.classList.add("copied");

        if (label) {
          label.textContent = "Copied";
        }

        window.setTimeout(() => {
          copyBtn.classList.remove("copied");

          if (label) {
            label.textContent = "Copy";
          }
        }, 1800);
      });
    }
  });

  const preCodeBlocks = {
    "tilder-example": `[core]
repo = "~/.dotfiles"

[git]
auto_commit = true`,
  };

  document.querySelectorAll(".code-block").forEach((element) => {
    element.textContent = preCodeBlocks[element.dataset.code] ?? "";
  });

  const terminalScreen = document.getElementById("tilderTerminalScreen");
  const terminalFrames = [
    { type: "command", text: "tilder init" },
    { type: "output", text: "Created repo at ~/.dotfiles", className: "is-muted" },
    { type: "output", text: "Created config at ~/.config/tilder/config.toml", className: "is-muted" },
    { type: "spacer" },
    { type: "command", text: "tilder add .config/nvim" },
    { type: "output", text: "ACTION    FILE", className: "is-strong" },
    { type: "output", text: "Added     .config/nvim/init.lua", className: "is-info" },
    { type: "output", text: "Added     .config/nvim/lua/plugins.lua", className: "is-info" },
    { type: "output", text: "2 files added", className: "is-success" },
    { type: "spacer" },
    { type: "command", text: "tilder status --counter" },
    { type: "output", text: "Managed: 24\nLinked: 24\nMissing: 0", className: "is-strong" },
    { type: "spacer" },
    { type: "command", text: "tilder doctor" },
    { type: "output", text: "Checking environment...\nRepository   OK\nConfig       OK\nGit          OK\nPermissions  OK\nDisk         OK (6K)\nSymlinks     OK\n", className: "is-strong" },
  ];

  const sleep = (duration) =>
    new Promise((resolve) => {
      window.setTimeout(resolve, duration);
    });

  function appendLine(text, className = "") {
    if (!terminalScreen) {
      return null;
    }

    const line = document.createElement("span");
    line.className = `tilder-terminal__line ${className}`.trim();
    line.textContent = text;
    terminalScreen.appendChild(line);
    terminalScreen.scrollTop = terminalScreen.scrollHeight;
    return line;
  }

  async function typeCommand(text) {
    if (!terminalScreen) {
      return;
    }

    const line = document.createElement("span");
    line.className = "tilder-terminal__line is-command";

    const prompt = document.createElement("span");
    prompt.className = "tilder-terminal__prompt";
    prompt.textContent = "$ ";

    const typed = document.createElement("span");
    const cursor = document.createElement("span");
    cursor.className = "tilder-terminal__cursor";
    cursor.textContent = "▋";

    line.append(prompt, typed, cursor);
    terminalScreen.appendChild(line);

    for (const char of text) {
      typed.textContent += char;
      terminalScreen.scrollTop = terminalScreen.scrollHeight;
      await sleep(40);
    }

    cursor.remove();
  }

  async function runTerminalDemo() {
    if (!terminalScreen) {
      return;
    }

    if (prefersReducedMotion) {
      terminalScreen.innerHTML = "";
      appendLine("$ tilder init", "is-command");
      appendLine("Created repo at ~/.dotfiles", "is-muted");
      appendLine("Created config at ~/.config/tilder/config.toml", "is-muted");
      appendLine("", "");
      appendLine("$ tilder add .config/nvim", "is-command");
      appendLine("ACTION    FILE", "is-strong");
      appendLine("Added     .config/nvim/init.lua", "is-info");
      appendLine("Added     .config/nvim/lua/plugins.lua", "is-info");
      appendLine("2 files added", "is-success");
      appendLine("", "");
      appendLine("$ tilder status --counter", "is-command");
      appendLine("Managed: 24  Linked: 24  Missing: 0", "is-strong");
      return;
    }

    while (true) {
      terminalScreen.innerHTML = "";

      for (const frame of terminalFrames) {
        if (frame.type === "spacer") {
          appendLine("");
          await sleep(180);
          continue;
        }

        if (frame.type === "command") {
          await typeCommand(frame.text);
          await sleep(320);
          continue;
        }

        appendLine(frame.text, frame.className);
        await sleep(220);
      }

      await sleep(2200);
    }
  }

  runTerminalDemo();
});
