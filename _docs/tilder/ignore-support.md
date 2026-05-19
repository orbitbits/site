---
layout: doc
part: 5
section: Filtering
menu: tilder
logo: https://raw.githubusercontent.com/orbitbits/tilder/refs/heads/main/.github/brand/logo-text/compact/tilder-variation-3.svg
title: Ignore Patterns
description: Manage your HOME files and directories with symlinks and Git.
date: 2026-04-18 17:59:04 -0300
tags: [Rust, CLI, Declarative, Dotfiles, Synchronization, Reproducible]
permalink: /tilder/documentation/ignore-support/
---

## Ignore Support

Tilder supports a repository-level `.tilderignore` file.

* The file must live at the root of the Tilder repository
* Ignore rules are applied when scanning repository contents
* Patterns use gitignore-style matching semantics

Example:

```text
*.log
cache/
.DS_Store
```

### What Tilder Ignores Internally

During repository scans, Tilder always excludes:

* `.git`
* `.tilderignore`
* `.tilder`
* files ending in `.bak`
