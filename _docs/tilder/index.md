---
layout: doc
part: 1
section: Introduction
menu: tilder
logo: https://raw.githubusercontent.com/evolvbits/tilder/refs/heads/main/.github/brand/logo-text/compact/tilder-variation-3.svg
title: What is Tilder?
description: Manage your HOME files and directories with symlinks and Git.
date: 2026-04-18 17:59:04 -0300
tags: [Rust, CLI, Declarative, Dotfiles, Synchronization, Reproducible]
permalink: /tilder/documentation/
---

## Introduction

**Manage, reproduce, and control everything in your `$HOME` — declaratively.**

`Tilder` is a fast and minimalist CLI that lets you define the desired state of your HOME directory and automatically
enforce it.

Instead of manually copying dotfiles, syncing folders, or rebuilding your environment from memory, you describe how your
`$HOME` should look — and `Tilder` makes your system converge to that state.

> More powerful than *stow*. Simpler than *chezmoi*.

---

## Why Tilder?

Traditional dotfile tools focus on files. `Tilder` focuses on **state**.

It treats your HOME directory as a reproducible environment — not just a collection of configs.

With `Tilder`, you can:

* Define the structure and contents of your `$HOME`
* Keep files and directories consistently in sync
* Recreate your environment reliably at any time
* Eliminate configuration drift
* Manage more than dotfiles — manage your **entire home state**

---

## Philosophy

Your `$HOME` should be:

* **Declarative** — defined by intent, not manual steps
* **Reproducible** — rebuildable at any time
* **Consistent** — always matching your desired state
* **Simple** — without unnecessary complexity

`Tilder` turns your HOME directory into a predictable and controlled environment.

---

## Overview

`Tilder` is a Rust CLI for managing files in your home directory on Linux and macOS through a repository-backed model.

Instead of keeping the original file in place, `Tilder` moves the managed file into a repository and creates a symlink back into `$HOME`. From that point on:

* The repository becomes the source of truth
* `$HOME` contains symlinks that represent the applied state
* `apply` re-creates or repairs those symlinks
* `restore` moves files back from the repository into `$HOME`
* `unlink` removes symlinks without deleting repository content
* `del` removes managed content from the repository and unlinks it from `$HOME`

`Tilder` manages files, not directories as first-class objects. Directory operations are recursive and act on all managed files under the selected path.
