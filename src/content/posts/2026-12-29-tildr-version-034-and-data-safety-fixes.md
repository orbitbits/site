---
layout: post # Do not change
title: "Tildr 0.3.4 — Safer Files, Secrets, and Sync"
description: "Tildr 0.3.4 fixes 29 problems. It keeps files it does not manage, stores the real content of your secrets, syncs safely, and keeps one active profile per machine."
date: 2026-12-29 11:00:00 -0300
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
tags: [tildr, release, dotfiles, bug-fixes, security, linux, macos]
product: tildr
update_date:
comments: true
published: true
---

Tildr 0.3.4 is now available. This release is about one thing: your files. We reviewed every command that moves, replaces, or removes something in your home directory, and fixed 29 problems in how Tildr handles files, secrets, and synchronization.

> **Do you keep secrets in Tildr?** Read **Before You Upgrade**. Bundles created by version 0.3.3 or older may not hold the content of your files.

## Files Tildr Does Not Manage Stay Where They Are

Some commands assumed that whatever they found in your home directory belonged to Tildr. Now they check first:

- **`tildr restore`** no longer replaces a regular file of yours. It checks every file before moving the first one, and changes nothing if there is a conflict.
- **`tildr unlink`**, **`tildr del`**, and **`tildr group unlink`** only remove symlinks that point to your Tildr repository. Links you created for something else are kept.
- **`tildr add`** refuses your whole home directory, the repository itself, and any directory that contains it. With several files, it validates all of them before moving any.
- **`tildr apply --force`** and **`tildr restore --force`** send the files they replace to the trash instead of deleting them.
- **`tildr profile del`** lists the variants that differ from your shared files, asks for confirmation, and moves them to the trash.

## Secrets You Can Actually Restore

This is the most important fix of the release. When a registered secret was also managed by Tildr, the encrypted bundle could store the symlink instead of the file. On a new machine, there was nothing to restore.

- The bundle now stores the **content** of each file.
- The data goes straight to GPG. Tildr no longer writes a temporary unencrypted archive inside the repository.
- **`tildr secret decrypt`** lists the local files that differ and asks before replacing them.
- **`tildr sync`** keeps the existing bundle when a secret is missing on the machine, instead of replacing it with an incomplete one.
- **`tildr mv`** keeps the registration and the bundle in step with the new path.

## Sync Without Surprises

- If a merge or rebase is unfinished, Tildr stops. Conflict markers are no longer committed by accident, and your manual resolution is not undone.
- The first sync to an empty remote now works.
- When there is a conflict, Tildr undoes the merge it started and tells you how to resolve it.

## One Active Profile per Machine

The active profile used to be stored in a versioned file, so choosing `work` on your laptop could also change your desktop after a sync. The choice now stays on each machine, in `.tildr/local.json`, which Git ignores. Your current profile keeps working until you choose another.

## Forgotten Links Are Found

When a file was deleted on another machine, its broken link stayed behind and no command noticed it. Tildr now records the links it creates: `tildr status` and `tildr doctor` report the broken ones, and `tildr apply` removes them.

## Results You Can Rely On

- `tildr doctor` returns an error status when it finds a problem, and also checks your secrets.
- `tildr status --json` always prints valid JSON and returns an error status when something is wrong.
- `tildr git status` no longer reports a clean repository when Git itself failed.

## Smaller Fixes

- `-n` is now the short form of `--dry-run` in every command. The old `-d` still works.
- `tildr edit` accepts editors with arguments, such as `code --wait`, and checks `VISUAL` before `EDITOR`.
- `tildr cat` works with binary files.
- `tildr backup` includes the time in the file name, so a second backup on the same day does not replace the first. Only you can read the file.
- `tildr init` keeps the repository you had already configured.
- `tildr add --nolink` now ignores exactly the file you chose, and not others with the same name.

## Before You Upgrade

**If you use `tildr secret`,** rebuild the bundle after upgrading. Do it on a machine that still has the original files, and before you erase or replace any computer:

```sh
tildr secret encrypt
tildr sync
```

Then run `tildr doctor`. It warns you if an older version left an unencrypted archive in the repository.

**If you use Tildr in scripts,** remember that `tildr doctor` and `tildr status --json` can now return an error status, so a script that ignored problems may stop.

## Get Tildr 0.3.4

On Linux:

```sh
curl -fsSL https://orbitbits.com/tildr/linux.sh | sh
```

On macOS:

```sh
curl -fsSL https://orbitbits.com/tildr/macos.sh | sh
```

If you installed Tildr from the OrbitBits repositories for APT, RPM, or [pacman](/blog/orbitbits-packages-for-arch-linux/), the new version arrives with your regular system updates.

Binaries, signed checksums, and the list of changes are on the [releases page](https://github.com/orbitbits/tildr/releases/tag/v0.3.4).

[Install Tildr](/tildr/#install){:.orbitbits-btn .orbitbits-btn--dark}
[Read the Documentation](/tildr/documentation/){:.orbitbits-btn .orbitbits-btn--dark-outline}
