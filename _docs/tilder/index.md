---
layout: doc
menu: tilder
logo: https://raw.githubusercontent.com/evolvbits/tilder/refs/heads/main/.github/brand/logo-text/compact/tilder-variation-3.svg
title: Tilder
description: "Declarative CLI for managing HOME directory configs on Linux."
date: 2026-04-18 17:59:04 -0300
tags: [Rust, CLI, Declarative, Dotfiles, Synchronization, Reproducible]
update_date:
published: false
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

## Overview

`Tilder` is a Rust CLI for managing files in your Linux home directory through a repository-backed model.

Instead of keeping the original file in place, `Tilder` moves the managed file into a repository and creates a symlink back into `$HOME`. From that point on:

- The repository becomes the source of truth
- `$HOME` contains symlinks that represent the applied state
- `apply` re-creates or repairs those symlinks
- `restore` moves files back from the repository into `$HOME`
- `unlink` removes symlinks without deleting repository content
- `del` removes managed content from the repository and unlinks it from `$HOME`

`Tilder` manages files, not directories as first-class objects. Directory operations are recursive and act on all managed files under the selected path.

## Repository Model

### Source of Truth

For every managed file:

1. The original file is moved from `$HOME` into the Tilder repository
2. A symlink is created at the original location in `$HOME`
3. Future reads and edits should happen against the repository-backed file

Example:

```text
$HOME/.config/nvim/init.lua        -> symlink
$HOME/.dotfiles/.config/nvim/init.lua  -> real file
```

### Default Paths

- Default repository: `~/.dotfiles`
- Config file: `~/.config/tilder/config.toml`
- If XDG config resolution is unavailable, Tilder falls back to `$HOME/.config/tilder/config.toml`

### Filesystem Constraint

Tilder is designed to operate with the repository and managed files inside the same `$HOME` filesystem.

- The repository is required to live inside `$HOME`
- The repository cannot be `$HOME` itself
- Cross-disk repository layouts are not a supported workflow
- In practice, you should keep the Tilder repository inside your home directory and on the same filesystem as the files you manage

This means Tilder is not intended for copying files from your home directory to a repository stored on another disk or external mount. Keep the repository in `$HOME`.

## Configuration

Tilder stores its user configuration in TOML:

```toml
[core]
repo = "~/.dotfiles"

[git]
auto_commit = true
```

### Supported Keys

- `core.repo`: repository path used by the CLI
- `git.auto_commit`: when enabled, Tilder automatically runs `git add -A` and `git commit -m ...` after `add`, `restore`, and `del`

## Path Resolution Rules

Most path arguments are interpreted relative to `$HOME`.

- `tilder add .config/nvim/init.lua` resolves to `$HOME/.config/nvim/init.lua`
- `tilder add ~/notes/todo.md` resolves from the home shortcut
- Absolute paths are accepted only if they still point inside `$HOME`

For `init --repo`, the repository path may be provided as:

- `~/...` for a home-relative path
- an absolute path inside `$HOME`
- a relative path, which is resolved from the current working directory and must still end up inside `$HOME`

## Ignore Support

Tilder supports a repository-level `.tilderignore` file.

- The file must live at the root of the Tilder repository
- Ignore rules are applied when scanning repository contents
- Patterns use gitignore-style matching semantics

Example:

```gitignore
*.log
cache/
.DS_Store
```

### What Tilder Ignores Internally

During repository scans, Tilder excludes:

- `.git`
- `.tilderignore`
- `.tilder`
- files ending in `.bak`

## Command Reference

### `tilder init`

Initializes the Tilder repository and writes the user configuration file.

```sh
tilder init
tilder init --repo ~/.dotfiles-work
tilder init --no-git
```

Options:

- `-r, --repo <PATH>`: repository path, which must be inside `$HOME`
- `--no-git`: skip `git init`
- `-q, --quiet`: suppress output
- `-f, --force`: reinitialize even if config already exists

Behavior:

- Creates the repository directory
- Writes `config.toml`
- Initializes a Git repository unless `--no-git` is used
- Refuses `$HOME` as the repository root
- Refuses repositories outside `$HOME`

### `tilder add`

Adds a file or a directory tree from `$HOME` into the repository and replaces each file with a symlink.

```sh
tilder add .bashrc
tilder add .config/nvim
tilder add .config/nvim/init.lua --dry-run
```

Options:

- `<path>`: file or directory in `$HOME`
- `-n, --dry-run`: preview actions without modifying files
- `-q, --quiet`: suppress output
- `-f, --force`: remove an existing repository target before moving the file

Behavior:

- Files are moved into the repository
- Symlinks are created at the original home path
- Directories are traversed recursively
- Paths matched by `.tilderignore` are skipped
- Already-correct symlinks are skipped
- If `git.auto_commit = true`, the repository is auto-committed after a successful run

### `tilder apply`

Applies repository state into `$HOME` by creating or repairing symlinks.

```sh
tilder apply
tilder apply --dry-run
tilder apply --force --verbose
```

Options:

- `-n, --dry-run`: preview actions
- `-v, --verbose`: include unchanged or skipped entries in output
- `-q, --quiet`: suppress output
- `-f, --force`: replace conflicting regular files or directories in `$HOME`

Behavior:

- Creates missing symlinks
- Repairs broken or incorrect symlinks automatically
- Skips regular files already present in `$HOME` unless `--force` is used
- Uses the repository as the source of truth

### `tilder status`

Shows the synchronization state of managed files.

```sh
tilder status
tilder status --json
tilder status --counter
```

Options:

- `-j, --json`: emit structured JSON
- `-c, --counter`: print aggregated counters

Status values:

- `linked`: symlink exists and points to the correct repository file
- `missing_link`: repository file exists but the home symlink is missing
- `broken_symlink`: a symlink exists but points somewhere else
- `not_a_symlink`: a regular file or directory exists where the symlink should be

### `tilder list`

Lists managed files in the repository.

```sh
tilder list
tilder list --long
tilder list --tree
```

Options:

- `-t, --tree`: show the repository as a tree
- `-l, --long`: show type and file size

Notes:

- Standard listing only includes managed files discovered by repository scanning
- Tree view prints the repository directory structure directly

### `tilder repo`

Prints the absolute path to the configured Tilder repository.

```sh
tilder repo
```

This is useful for shell automation. On Linux, you can create a convenient alias:

```sh
alias tilder-repo='cd "$(tilder repo)"'
```

After that, `tilder-repo` will take you directly to the Tilder repository.

### `tilder cat`

Prints the content of a managed file from the repository.

```sh
tilder cat .bashrc
tilder cat .config/nvim/init.lua --less
tilder cat config
```

Options:

- `<target>`: managed file path, or the special target `config`
- `-l, --less`: open output in a pager

Behavior:

- If no target is passed, Tilder opens an interactive picker
- `config` resolves to the Tilder config file
- When `--less` is used, Tilder respects `$PAGER` and falls back to `less -RFX` on TTY output

### `tilder edit`

Opens a managed file in the repository with the configured editor.

```sh
tilder edit .bashrc
tilder edit
```

Behavior:

- If no target is passed, Tilder opens an interactive picker
- Editor resolution order: `$EDITOR`, then `$VISUAL`, then `nano`

### `tilder unlink`

Removes symlinks from `$HOME` without touching the repository content.

```sh
tilder unlink .bashrc
tilder unlink .config/nvim
tilder unlink --all
```

Options:

- `<target>`: managed file or directory prefix
- `-a, --all`: unlink everything
- `-n, --dry-run`: preview changes
- `-q, --quiet`: suppress output
- `-f, --force`: skip confirmation prompts

Behavior:

- Only symlinks in `$HOME` are removed
- Repository files remain untouched
- Directory targets are expanded recursively over managed files
- Empty parent directories in `$HOME` are cleaned up when possible

### `tilder restore`

Moves managed files back from the repository into `$HOME` and removes the symlinks.

```sh
tilder restore .bashrc
tilder restore .config/nvim
tilder restore --all
```

Options:

- `<target>`: managed file or directory prefix
- `-a, --all`: restore everything
- `-n, --dry-run`: preview changes
- `-q, --quiet`: suppress output
- `-f, --force`: skip confirmation prompts

Behavior:

- Removes the home symlink if present
- Moves the real file back into `$HOME`
- Removes empty directories from the repository after restoration
- Auto-commits the repository when `git.auto_commit = true`

### `tilder del`

Deletes managed files from the repository and unlinks them from `$HOME`.

```sh
tilder del .bashrc
tilder del .config/nvim
tilder del --all
tilder del .bashrc --purge
```

Options:

- `<target>`: managed file or directory prefix
- `-a, --all`: delete everything
- `-n, --dry-run`: preview changes
- `-q, --quiet`: suppress output
- `-f, --force`: skip confirmation prompts
- `-p, --purge`: permanently delete instead of moving to trash

Behavior:

- Removes the symlink from `$HOME` if it exists
- Deletes repository files
- Default mode tries to send files to trash
- `--purge` permanently removes repository files
- Auto-commits the repository when `git.auto_commit = true`

### `tilder sync`

Pushes the repository to its Git remote.

```sh
tilder sync
tilder sync --dry-run
tilder sync --force
```

Options:

- `-n, --dry-run`: show what would be pushed
- `-q, --quiet`: suppress output
- `-f, --force`: pass `--force` to `git push`

Behavior:

- Requires `git` in `PATH`
- Detects the current branch
- Uses the configured upstream when available
- Falls back to `origin/<current-branch>` when needed
- Fails if no remote is configured

### `tilder doctor`

Runs a health check against the Tilder environment.

```sh
tilder doctor
```

Checks include:

- repository existence
- config file existence
- Git repository presence
- access permissions
- repository disk usage
- broken, missing, or conflicting symlinks

### `tilder info`

Displays project metadata.

```sh
tilder info credits
tilder info license
```

Modes:

- `credits`: build metadata, repository, license, commit, maintainer, homepage
- `license`: installed license text through a pager when available

## Interactive Behavior

When a target is omitted, Tilder opens an interactive picker for:

- `cat`
- `edit`
- `unlink`
- `restore`
- `del`

The picker operates on the list of managed files discovered in the repository.

## Typical Workflow

```sh
tilder init
tilder add .bashrc
tilder add .config/nvim
tilder status
tilder apply
tilder sync
```

Typical recovery and maintenance flow:

```sh
tilder status
tilder doctor
tilder unlink .config/nvim
tilder restore .bashrc
```

## Operational Notes

- Tilder is designed for Linux home-directory management
- The repository must stay inside `$HOME`
- Relative paths for managed targets are interpreted from `$HOME`
- Directory operations are recursive over files under that path
- `apply` does not overwrite conflicting regular files unless `--force` is provided
- `unlink` removes only symlinks, never repository content
- `restore` moves the real file back out of the repository
- `del` removes repository content and can either trash or permanently purge it

## Summary

Tilder turns `$HOME` into a repository-backed declarative environment. Its model is simple:

- store real files in a repository
- expose them into `$HOME` through symlinks
- inspect drift with `status`
- converge state with `apply`
- recover ownership with `restore`

For reliable operation, keep the repository in your home directory, use `.tilderignore` to exclude unmanaged artifacts, and treat `tilder repo` as the canonical way to locate the repository in scripts and shell aliases.
