---
layout: doc
menu: tilder
title: Overview
part: 2
section: Introduction
permalink: /tilder/documentation/overview/
---

# Overview

`Tilder` is a Rust CLI for managing files in your home directory on Linux and macOS through a repository-backed model.

Instead of keeping the original file in place, `Tilder` moves the managed file into a repository and creates a symlink back into `$HOME`. From that point on:

* The repository becomes the source of truth
* `$HOME` contains symlinks that represent the applied state
* `apply` re-creates or repairs those symlinks
* `restore` moves files back from the repository into `$HOME`
* `unlink` removes symlinks without deleting repository content
* `del` removes managed content from the repository and unlinks it from `$HOME`

`Tilder` manages files, not directories as first-class objects. Directory operations are recursive and act on all managed files under the selected path.
