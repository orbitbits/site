---
layout: doc
part: 4
section: Path Handling
menu: tilder
logo: https://raw.githubusercontent.com/orbitbits/tilder/refs/heads/main/.github/brand/logo-text/compact/tilder-variation-3.svg
title: Resolution Rules
description: Manage your HOME files and directories with symlinks and Git.
date: 2026-04-18 17:59:04 -0300
tags: [Rust, CLI, Declarative, Dotfiles, Synchronization, Reproducible]
permalink: /tilder/documentation/path-resolution/
---

## Path Resolution Rules

Most path arguments are interpreted relative to `$HOME`.

* `tilder add .config/nvim/init.lua` resolves to `$HOME/.config/nvim/init.lua`
* `tilder add ~/notes/todo.md` resolves from the home shortcut
* Absolute paths are accepted only if they still point inside `$HOME`

For `init --repo`, the repository path may be provided as:

* `~/...` for a home-relative path
* an absolute path inside `$HOME`
* a relative path, which is resolved from the current working directory and must still end up inside `$HOME`
