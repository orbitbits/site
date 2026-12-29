---
layout: post # Do not change
banner: 2026-12-29-tildr-version-040-and-new-features.png
title: "Tildr 0.4.0 — See, Understand, and Undo Changes"
description: "Tildr 0.4.0 brings eight new commands. Compare files, undo operations, stop secrets before Git sees them, and let each machine choose its profile."
date: 2026-12-29 18:00:00 -0300
author:
  avatar: https://williamcanin.github.io/assets/images/avatars/wcanin_back.png
  name: William C. Canin
  description: |
    Founder and CEO of OrbitBits, where he leads the organization’s strategic vision, technical direction, and product development. He is responsible for the conception and creation of the company’s initial projects, including Tildr, Smog, SeedCTL, and ARGVUS. He holds a degree in Systems Analysis and Development and has over 10 years of experience in software development, with a focus on architecture, engineering, and the creation of technological solutions.
  socials:
    - title: Personal Page
      icon: bi bi-globe
      url: https://raw.githubusercontent.com/williamcanin/URL/refs/heads/main/content
    - title: GitHub
      icon: bi bi-github
      url: https://github.com/williamcanin
tags: [tildr, release, dotfiles, new-features, security, linux, macos]
product: tildr
update_date:
comments: true
published: true
---

Tildr 0.4.0 is now available. Version 0.3.4 made your files safer. This one helps you understand what happens to them, and gives you a way back when something goes wrong. It brings eight new commands and improves many of the ones you already use.

> **Do you use Tildr in scripts?** Read **Before You Upgrade**. `tildr add` now stops when a file looks like a secret.

## See What Changed, and Why

- **`tildr diff`** compares your home directory with the repository. With two `--profile` options, it compares two profiles with each other.
- **`tildr why`** explains one file: which profile is active, which copy is in use, and which ones are hidden by it.
- **`tildr log`** shows the history of a file by its path in your home directory, even after it was deleted.

## Keep a Change, or Take It Back

Some programs replace a link with a regular file when they save their settings. Until now, the way out was to overwrite that file with the copy in the repository. Now you choose:

```sh
tildr diff ~/.gitconfig
tildr adopt ~/.gitconfig
```

`tildr adopt` keeps the version in your home directory, moves it to the repository, and creates the link again.

If you change your mind, **`tildr undo`** reverts the last operation that Tildr committed. It adds a new commit instead of rewriting the history, so it is safe even after a sync.

**`tildr prune`** completes the set: it removes links to files that are no longer in the repository.

## Secrets Are Stopped at the Door

`tildr add` now looks for private keys, access tokens, and files such as `.env` and `.netrc` before it moves anything. You can cancel, encrypt the file, or add it as it is. To encrypt it right away, use `--secret`:

```sh
tildr add --secret ~/.netrc
tildr secret status
```

**`tildr secret status`** tells you which secrets changed after they were last encrypted, without asking for a passphrase.

## Each Machine Finds Its Profile

Describe your machines once, and Tildr selects the right profile on each of them by host name, operating system, or environment variable:

```sh
tildr profile match work --host 'work-*'
```

A profile you choose with `tildr profile set` still comes first. Run `tildr profile set --auto` to follow the rules again.

## Run Your Own Commands

**`tildr hook`** runs a command after Tildr updates your links or receives changes from another machine, for example to reload a program:

```sh
tildr hook add apply 'tmux source-file ~/.tmux.conf'
```

Hooks travel with your repository, but they never run on a new machine until you approve them there with `tildr hook approve`.

## More Improvements

- **`tildr config`** reads and changes the settings, and checks each value before saving it.
- **`tildr backup restore`** brings a backup back and keeps a copy of the current repository.
- **`tildr doctor --fix`** repairs missing and outdated links.
- **`tildr suggest --add`** lets you choose the suggested files from a list, and now knows more programs.
- **`tildr git`** runs any Git command in your repository.
- `list`, `stats`, `doctor`, `profile list`, and `apply --check` accept `--json`.
- Shell completion now suggests your files, profiles, and groups.

We also reviewed and reorganized the [documentation](/tildr/documentation/).

## Before You Upgrade

- **Scripts and file manager plugins:** without a terminal, `tildr add` refuses a file that looks like a secret and changes nothing. Use `--secret` to encrypt it, or `--allow-secrets` to add it as it is.
- **Shell completion:** generate the script again with `tildr completions` to get the new suggestions.
- **Profile rules:** upgrade all your machines before you use `tildr profile match`. Older versions can erase the rules when they change your profiles.

## Get Tildr 0.4.0

On Linux:

```sh
curl -fsSL https://orbitbits.com/tildr/linux.sh | sh
```

On macOS:

```sh
curl -fsSL https://orbitbits.com/tildr/macos.sh | sh
```

If you installed Tildr from the OrbitBits repositories for APT, RPM, or [pacman](/blog/orbitbits-packages-for-arch-linux/), the new version arrives with your regular system updates.

Binaries, signed checksums, and the list of changes are on the [releases page](https://github.com/orbitbits/tildr/releases/tag/v0.4.0).

[Install Tildr](/tildr/#install){:.orbitbits-btn .orbitbits-btn--dark}
[Read the Documentation](/tildr/documentation/){:.orbitbits-btn .orbitbits-btn--dark-outline}
