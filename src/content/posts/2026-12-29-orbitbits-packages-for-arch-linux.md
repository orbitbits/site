---
layout: post # Do not change
banner: 2026-12-29-orbitbits-packages-for-arch-linux.png
title: "OrbitBits Packages Are Now Available for Arch Linux"
description: "OrbitBits now has a signed pacman repository. Install Smog and Tildr on Arch Linux with pacman, and receive new versions with your regular system updates."
date: 2026-12-29 10:00:00 -0300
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
tags: [arch-linux, pacman, packages, smog, tildr, linux]
update_date:
comments: true
published: true
---

OrbitBits now has an official package repository for Arch Linux. **Smog** and **Tildr** are the first two products in it: install them with `pacman` and receive new versions with your regular system updates.

The repository joins the ones we already maintain for APT and RPM, all served from [packages.orbitbits.com](https://packages.orbitbits.com) and signed with the same OrbitBits key.

## Available Packages

| Package | Version | Description |
|---|---|---|
| `smog` | 0.4.0 | Overwrites files, folders, free space, and block devices |
| `tildr` | 0.3.3 | Manages and reproduces your HOME directory with symlinks and Git |

Both packages are built for `x86_64`.

## Set Up the Repository

You only need to do this once.

**1. Download the OrbitBits key and check its fingerprint:**

```sh
curl -fsSL https://packages.orbitbits.com/keys/orbitbits.gpg -o /tmp/orbitbits.gpg
gpg --show-keys --with-fingerprint /tmp/orbitbits.gpg
```

Continue only if the fingerprint is exactly this one:

```text
DE28 149E 82A4 6E51 82C4  2E71 6FC4 9061 3020 3368
```

**2. Add the key to pacman and sign it locally:**

```sh
sudo pacman-key --add /tmp/orbitbits.gpg
sudo pacman-key --lsign-key DE28149E82A46E5182C42E716FC4906130203368
```

**3. Add the repository to `/etc/pacman.conf`:**

```sh
curl -fsSL https://packages.orbitbits.com/arch/orbitbits.conf | sudo tee -a /etc/pacman.conf
```

**4. Update the system and install what you need:**

```sh
sudo pacman -Syu
sudo pacman -S smog tildr
```

From then on, `sudo pacman -Syu` updates OrbitBits packages together with the rest of your system.

## The Same Binary, Signed

Each package carries the same binary that we publish in the GitHub release of that version. Nothing is compiled again, and nothing is downloaded during the installation.

The packages and the repository database are signed, and the configuration above uses `SigLevel = Required`. pacman refuses a package without a valid signature from a key you trust.

## Repository or AUR?

The AUR packages `smog-bin` and `tildr-bin` are still available, and both options install the same program. Choose the one that fits your routine:

- **OrbitBits repository:** installs and updates with `pacman` alone, and nothing is built on your machine.
- **AUR:** suits you if you already use an AUR helper and prefer to review each `PKGBUILD`.

Only one of the two can be installed at a time. To move from the AUR to the repository, set it up as shown above and install the new package. pacman asks whether it should remove the old one:

```sh
sudo pacman -S smog
sudo pacman -S tildr
```

Your Tildr configuration and files stay where they are.

## What Comes Next

The Arch Linux package is now part of the release process of both products. New versions of Smog and Tildr will reach APT, RPM, and pacman from the same release.

If something does not work as expected, open an issue in the repository of [Smog](https://github.com/orbitbits/smog/issues) or [Tildr](https://github.com/orbitbits/tildr/issues).

[Discover Smog](/smog/){:.orbitbits-btn .orbitbits-btn--dark}
[Discover Tildr](/tildr/){:.orbitbits-btn .orbitbits-btn--dark-outline}
