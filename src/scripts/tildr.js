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

  const installCommands = {
    "linux-install":   "curl -fsSL https://orbitbits.com/tildr/linux.sh | sh",
    "linux-uninstall": "curl -fsSL https://orbitbits.com/tildr/linux.sh | sh -s -- --uninstall",
    "macos-install":   "curl -fsSL https://orbitbits.com/tildr/macos.sh | sh",
    "macos-uninstall": "curl -fsSL https://orbitbits.com/tildr/macos.sh | sh -s -- --uninstall",
    "arch-install": `# Import GPG key
curl -fsSL https://packages.orbitbits.com/keys/orbitbits.gpg -o /tmp/orbitbits.gpg
sudo pacman-key --add /tmp/orbitbits.gpg
sudo pacman-key --lsign-key DE28149E82A46E5182C42E716FC4906130203368

# Add repository
curl -fsSL https://packages.orbitbits.com/arch/orbitbits.conf | sudo tee -a /etc/pacman.conf

# Install
sudo pacman -Syu
sudo pacman -S tildr`,
    "arch-aur": "yay -S tildr-bin",
    "arch-uninstall": `# Installed from the OrbitBits repository
sudo pacman -R tildr

# Installed from the AUR
sudo pacman -R tildr-bin`,
    "deb-install": `# Import GPG key
curl -fsSL https://packages.orbitbits.com/keys/orbitbits.gpg \\
  | sudo gpg --dearmor -o /usr/share/keyrings/orbitbits.gpg

# Add repository
echo "deb [signed-by=/usr/share/keyrings/orbitbits.gpg] https://packages.orbitbits.com/deb stable main" \\
  | sudo tee /etc/apt/sources.list.d/orbitbits.list

# Install
sudo apt update && sudo apt install tildr`,
    "deb-uninstall": `# Remove package
sudo apt remove tildr

# Remove repository
sudo rm /etc/apt/sources.list.d/orbitbits.list

# Remove GPG key
sudo rm /usr/share/keyrings/orbitbits.gpg

# Update package list
sudo apt update`,
    "rpm-install": `# Import GPG key
sudo rpm --import https://packages.orbitbits.com/keys/orbitbits.gpg

# Add repository
sudo dnf config-manager addrepo \\
  --from-repofile=https://packages.orbitbits.com/rpm/orbitbits.repo

# Install
sudo dnf install tildr`,
    "rpm-uninstall": `# Remove package
sudo dnf remove tildr

# Remove repository
sudo rm /etc/yum.repos.d/orbitbits.repo`,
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
          label.textContent = window.obT("Copied");
        }

        window.setTimeout(() => {
          copyBtn.classList.remove("copied");

          if (label) {
            label.textContent = window.obT("Copy");
          }
        }, 1800);
      });
    }
  });

  const preCodeBlocks = {
    "tildr-example": `[core]
repo = "~/.dotfiles"

[git]
auto_commit = true`,
  };

  document.querySelectorAll(".code-block").forEach((element) => {
    element.textContent = preCodeBlocks[element.dataset.code] ?? "";
  });

  const terminalScreen = document.getElementById("tildrTerminalScreen");
  const terminalFrames = [
    { type: "command", text: "tildr init" },
    { type: "output", text: "Created repo at ~/.dotfiles", className: "is-muted" },
    { type: "output", text: "Created config at ~/.config/tildr/config.toml", className: "is-muted" },
    { type: "spacer" },
    { type: "command", text: "tildr add ~/.config/nvim" },
    { type: "output", text: "ACTION    FILE", className: "is-strong" },
    { type: "output", text: "Added     ~/.config/nvim/init.lua", className: "is-info" },
    { type: "output", text: "Added     ~/.config/nvim/lua/plugins.lua", className: "is-info" },
    { type: "output", text: "2 files added", className: "is-success" },
    { type: "spacer" },
    { type: "command", text: "tildr status --counter" },
    { type: "output", text: "Managed: 24\nLinked: 24\nMissing: 0", className: "is-strong" },
    { type: "spacer" },
    { type: "command", text: "tildr doctor" },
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
    line.className = `tildr-terminal__line ${className}`.trim();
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
    line.className = "tildr-terminal__line is-command";

    const prompt = document.createElement("span");
    prompt.className = "tildr-terminal__prompt";
    prompt.textContent = "$ ";

    const typed = document.createElement("span");
    const cursor = document.createElement("span");
    cursor.className = "tildr-terminal__cursor";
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
      appendLine("$ tildr init", "is-command");
      appendLine("Created repo at ~/.dotfiles", "is-muted");
      appendLine("Created config at ~/.config/tildr/config.toml", "is-muted");
      appendLine("", "");
      appendLine("$ tildr add ~/.config/nvim", "is-command");
      appendLine("ACTION    FILE", "is-strong");
      appendLine("Added     ~/.config/nvim/init.lua", "is-info");
      appendLine("Added     ~/.config/nvim/lua/plugins.lua", "is-info");
      appendLine("2 files added", "is-success");
      appendLine("", "");
      appendLine("$ tildr status --counter", "is-command");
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
