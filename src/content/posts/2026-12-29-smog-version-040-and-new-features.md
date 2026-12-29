---
layout: post # Do not change
banner: 2026-12-29-smog-version-040-and-new-features.png
title: "Smog 0.4.0 — Open Source, Safer Wipes, and a Built-in Window"
description: "Smog 0.4.0 is free software under the GPL-3.0. It refuses dangerous targets, reports every failure, previews and verifies its work, and wipes whole disks with strict checks."
date: 2026-12-29 09:00:00 -0300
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
tags: [smog, release, open-source, data-sanitization, secure-delete, linux, security]
product: smog
update_date:
comments: true
published: true
---

Smog 0.4.0 is now available. It is the largest update since the first release: the source code is public, the tool is stricter about what it accepts as a target, and it tells you exactly what it did and what it could not do.

## Smog Is Now Open Source

Smog is now free software under the **GPL-3.0**. You can read, build, change, and share the code, which lives in the [public repository](https://github.com/orbitbits/smog).

A tool that destroys data asks for a lot of trust. With the source open, you can check how it chooses targets, what it writes, and when it refuses to continue. The Smog name and logo remain reserved under the [Trademark Policy](https://github.com/orbitbits/smog/blob/main/TRADEMARK_POLICY.md).

## Safer Targets

A mistyped path should not cost you a system. Before it writes anything, Smog now applies stricter rules:

- **Symbolic links are never followed.** The link is removed and the file it points to stays untouched.
- **Critical paths are refused:** `/`, your home directory, and every directory above it.
- **Nested mount points are skipped** when you target a folder.
- **Devices in use are refused,** including those below LUKS, LVM, and RAID layers.
- **Root is accepted only for block devices.** Files and folders are handled as your regular user.

## See It Before You Run It

The new `--dry-run` option lists what would be destroyed and changes nothing:

```text
$ smog reports --dry-run
  smog — Secure Data Erasure
  Scanning file(s)...
  reports/notes.txt  2 B
  reports/clients.csv  8.91 KiB
  reports/q3-draft.pdf  47.08 KiB
  ✓ Dry run: 3 file(s) (55.99 KiB), 0 other entries and 1 directories. Nothing was changed.
```

## New Options

| Option | What it does |
|---|---|
| `--dry-run` | Shows what would be done without changing anything |
| `--verify` | Reads the last pass back and compares it before removing the file |
| `--keep` | Overwrites the content but keeps the file, with the same size |
| `--force` | Also destroys read-only files that you own |
| `--free-space <DIR>` | Overwrites the free space of the filesystem that contains `DIR` |
| `--json` | Writes a JSON report to standard output, for scripts |
| `--completions <SHELL>` | Prints a completion script for your shell |

For example, five passes with the last one verified:

```sh
smog secret.txt -n 5 --verify
```

## Whole-Disk Wipes Leave the Experimental State

Wiping a block device is now a stable feature, built around one idea: you should be certain about which disk you are about to erase.

- Smog shows the model, size, and partitions of the device, then asks you to type a confirmation phrase.
- Read-only devices, empty devices, and devices in use are refused.
- In discard mode, Smog reads samples of the device afterwards. If the old data can still be read, the wipe fails instead of reporting success.

> **Warning:** Wiping a disk is irreversible. Run `smog /dev/sdX --dry-run` first and check the device it shows.

## A Built-in Window

Smog remains a command-line tool, and now has an optional window for confirmation, progress, and results:

```sh
SMOG_USE_GUI=1 smog ~/my_folder
```

The window is part of Smog and replaces the Zenity dialogs. Work starts only after the window opens, so a missing display never destroys anything. Closing the window stops the operation, and the report says so.

## Results You Can Rely On

Every failure is now reported, and the exit status reflects what happened:

- `0`: everything was done;
- `1`: something failed, was skipped, or was canceled;
- `2`: invalid usage.

Combined with `--json`, this makes Smog dependable in scripts and scheduled cleanups.

## Faster, on More Machines

This version renames each file once, synchronizes to disk less often, and generates random data in user space. The binary also no longer requires a processor with AVX2, so it runs on older x86_64 machines.

## Before You Upgrade

If you use Smog in scripts, review these changes:

- `-n` is now the **exact** number of passes. The default is 3 for files, and 1 for devices and free space.
- `SMOG_USE_ZENITY` was replaced by `SMOG_USE_GUI`.
- `*` no longer matches hidden files.
- Failures return a nonzero exit status, so a script that ignored them may now stop.

## Know the Limits

No software can promise that every copy of your data is gone. SSDs keep spare blocks that overwriting cannot reach, and filesystems such as btrfs and zfs write new data to other blocks, so old content and snapshots may remain. Smog warns you when a file is on one of them. The [documentation](/smog/documentation/) explains each case.

For storage that holds sensitive data, combine Smog with full-disk encryption.

## Get Smog 0.4.0

On any Linux distribution, on `x86_64`:

```sh
curl -fsSL https://orbitbits.com/smog/linux.sh | sh
```

Smog is also available as a package for Debian, Ubuntu, Fedora, and Arch Linux. Arch Linux users can now choose between the AUR and the [new OrbitBits repository for pacman](/blog/orbitbits-packages-for-arch-linux/).

Binaries, signed checksums, and the complete list of changes are on the [releases page](https://github.com/orbitbits/smog/releases/tag/v0.4.0).

[Install Smog](/smog/#install){:.orbitbits-btn .orbitbits-btn--dark}
[Read the Documentation](/smog/documentation/){:.orbitbits-btn .orbitbits-btn--dark-outline}
