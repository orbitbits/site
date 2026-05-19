---
layout: doc
part: 7
section: CLI Reference
menu: tilder
logo: https://raw.githubusercontent.com/orbitbits/tilder/refs/heads/main/.github/brand/logo-text/compact/tilder-variation-3.svg
title: Core Commands
description: Manage your HOME files and directories with symlinks and Git.
date: 2026-04-18 17:59:04 -0300
tags: [Rust, CLI, Declarative, Dotfiles, Synchronization, Reproducible]
permalink: /tilder/documentation/commands/
---

## Command Reference

> [!TIP]
> The `add`, `restore`, and `unlink` commands accept multiple file parameters simultaneously.
>
> ```sh
> tilder add .config/nvim/init.vim .config/nvim/lua/plugins.lua
> tilder restore .config/nvim/init.vim .config/nvim/lua/plugins.lua
> tilder unlink .config/nvim/init.vim .config/nvim/lua/plugins.lua
> ```
>
> If a path contains spaces, use single or double quotes:
>
> ```sh
> tilder unlink '.config/my app/config.toml' .config/nvim/init.vim
> ```

---

### `tilder init`

Initializes the Tilder repository and writes the user configuration file.

```sh
tilder init
tilder init --repo ~/.dotfiles-work
tilder init --no-git
tilder init --force
tilder init --quiet
```

Options:

| Flag            | Short| Description                                |
|-----------------|------|-----------------------------------------------|
| `--repo <PATH>` | `-r` | Repository path, must be inside `$HOME`    |
| `--no-git`      |      | Skip `git init`                            |
| `--force`       | `-f` | Reinitialize even if config already exists |
| `--quiet`       | `-q` | Suppress output                            |

Behavior:

* Creates the repository directory
* Writes `~/.config/tilder/config.toml`
* Detects whether Git is available in `PATH`
* Writes `[git].available` to the config
* Initializes a Git repository only when Git is available and `--no-git` is not used
* Refuses `$HOME` itself as the repository root
* Refuses repositories outside `$HOME`
* If already initialized and `--force` is not passed, refreshes the saved Git availability state

---

### `tilder import`

Clone a remote dotfiles repository and apply it.

```sh
tilder import https://github.com/user/dotfiles
tilder import https://github.com/user/dotfiles ~/.dotfiles
tilder import https://github.com/user/dotfiles --force
```

Options:

| Flag              | Short | Description                                                        |
|-------------------|-------|---------------------------------------------------------------------|
| `--dest <PATH>`   | `-d`  | Local destination path (default: `~/.dotfiles`)                    |
| `--force`         | `-f`  | Overwrite existing config if it points to a different repo         |
| `--dry-run`       | `-n`  | Show what would be done without making changes                     |
| `--quiet`         | `-q`  | Suppress output                                                    |

Behavior:

* Clones the Git repository to the specified destination (or `~/.dotfiles`)
* Creates or updates `~/.config/tilder/config.toml` with the repository path
* Automatically runs `apply` to establish symlinks
* Destination must be inside `$HOME`
* Refuses to overwrite a config pointing to a different repository unless `--force` is used

---

### `tilder add`

Adds a file or a directory tree from `$HOME` into the repository and replaces each file with a symlink.

```sh
tilder add .bashrc
tilder add .config/nvim
tilder add .config/nvim/init.lua --dry-run
tilder add .bashrc .config/nvim/init.lua
```

Options:

| Flag        | Short | Description                                                 |
|-------------|-------|-------------------------------------------------------------|
| `--dry-run` | `-n`  | Preview actions without modifying files                     |
| `--force`   | `-f`  | Remove an existing repository target before moving the file |
| `--quiet`   | `-q`  | Suppress output                                             |

Behavior:

* Files are moved into the repository
* Symlinks are created at the original home path
* Directories are traversed recursively
* Paths matched by `.tilderignore` are skipped
* Already-correct symlinks are skipped silently
* If `git.auto_commit = true`, the repository is auto-committed after a successful run

---

### `tilder apply`

Applies repository state into `$HOME` by creating or repairing symlinks.

```sh
tilder apply
tilder apply --dry-run
tilder apply --force --verbose
```

Options:

| Flag        | Short | Description                                                |
|-------------|-------|-------------------------------------------------------------|
| `--dry-run` | `-n`  | Preview actions                                            |
| `--verbose` | `-v`  | Include unchanged or skipped entries in output             |
| `--force`   | `-f`  | Replace conflicting regular files or directories in `$HOME`|
| `--quiet`   | `-q`  | Suppress output                                            |

Behavior:

* Creates missing symlinks for all managed files
* Repairs broken or incorrect symlinks automatically
* Skips regular files already present in `$HOME` unless `--force` is used
* Uses the repository as the source of truth
* Does not modify repository content

---

### `tilder status`

Shows the synchronization state of all managed files.

```sh
tilder status
tilder status --json
tilder status --counter
```

Options:

| Flag        | Short| Description                    |
|-------------|------|--------------------------------|
| `--json`    | `-j` | Emit structured JSON output    |
| `--counter` | `-c` | Print aggregated counters only |

Status values:

| Status           | Meaning                                                        |
|------------------|----------------------------------------------------------------|
| `linked`         | Symlink exists and points to the correct repository file       |
| `missing_link`   | Repository file exists but the home symlink is absent          |
| `broken_symlink` | A symlink exists but points to a wrong target                  |
| `not_a_symlink`  | A regular file or directory exists where the symlink should be |

The `--counter` mode prints a summary like:

```text
Managed: 12
Linked: 10
Missing: 1
Broken: 0
Not symlink: 1
```

---

### `tilder list`

Lists managed files in the repository.

```sh
tilder list
tilder list --long
tilder list --tree
```

Options:

| Flag     | Short| Description                             |
|----------|------|-----------------------------------------|
| `--tree` | `-t` | Show the repository as a directory tree |
| `--long` | `-l` | Show type and file size for each entry  |

Notes:

* Standard listing includes only managed files discovered by repository scanning
* Tree view prints the repository directory structure directly
* `.tilderignore` patterns and internally excluded files are not shown

---

### `tilder repo path`

Prints the absolute path to the configured Tilder repository.

```sh
tilder repo path
```

Useful for shell automation and aliases:

```sh
alias tilder-repo='cd "$(tilder repo path)"'
```

After that, `tilder-repo` takes you directly to the repository.

---

### `tilder git status`

Runs `git status` scoped to the Tilder repository.

```sh
tilder git status
```

Behavior:

* Uses the configured repository as both `--git-dir` and `--work-tree`
* Prints a success message when the repository is clean
* Prints an informational message plus the normal `git status` output when there are tracked or untracked changes

---

### `tilder cat`

Prints the content of a managed file from the repository.

```sh
tilder cat .bashrc
tilder cat .config/nvim/init.lua --less
tilder cat config
tilder cat
```

Options:

| Flag     | Short| Description            |
|----------|------|------------------------|
| `--less` | `-l` | Open output in a pager |

Behavior:

* If no target is passed, Tilder opens an interactive picker
* The special target `config` resolves to the Tilder config file itself
* When `--less` is used, Tilder respects `$PAGER` and falls back to `less -RFX` on TTY output

You can use your preferred file viewers by using the PAGER environment variable like this:

```sh
PAGER=bat tilder cat --less
```

---

### `tilder edit`

Opens a managed file in the repository with the configured editor.

```sh
tilder edit .bashrc
tilder edit
```

Behavior:

* If no target is passed, Tilder opens an interactive picker
* Editor resolution order: `$EDITOR` → `$VISUAL` → `nano`
* Edits are made directly in the repository file; the symlink in `$HOME` reflects the change immediately

You can open it with your preferred editor using the `EDITOR` environment variable like this:

```sh
EDITOR=vim tilder edit .bashrc
```

---

### `tilder unlink`

Removes symlinks from `$HOME` without touching the repository content.

```sh
tilder unlink .bashrc
tilder unlink .config/nvim
tilder unlink .bashrc .config/nvim/init.lua
tilder unlink --all
```

Options:

| Flag        |Short | Description               |
|-------------|------|---------------------------|
| `--all`     | `-a` | Unlink all managed files  |
| `--dry-run` | `-n` | Preview changes           |
| `--force`   | `-f` | Skip confirmation prompts |
| `--quiet`   | `-q` | Suppress output           |

Behavior:

* Only symlinks in `$HOME` are removed
* Repository files remain untouched
* Directory targets are expanded recursively over managed files
* Confirms before acting on a directory target unless `--force` is passed
* Empty parent directories in `$HOME` are cleaned up when possible
* If no target is passed, Tilder opens an interactive picker

---

### `tilder restore`

Moves managed files back from the repository into `$HOME` and removes the symlinks.

```sh
tilder restore .bashrc
tilder restore .config/nvim
tilder restore .bashrc .config/nvim/init.lua
tilder restore --all
```

Options:

| Flag        | Short| Description               |
|-------------|------|---------------------------|
| `--all`     | `-a` | Restore all managed files |
| `--dry-run` | `-n` | Preview changes           |
| `--force`   | `-f` | Skip confirmation prompts |
| `--quiet`   | `-q` | Suppress output           |

Behavior:

* Removes the home symlink if present
* Moves the real file back from the repository into `$HOME`
* Removes empty directories from the repository after restoration
* Confirms before acting on a directory target unless `--force` is passed
* If no target is passed, Tilder opens an interactive picker
* Auto-commits the repository when `git.auto_commit = true`

---

### `tilder del`

Deletes managed files from the repository and unlinks them from `$HOME`.

```sh
tilder del .bashrc
tilder del .config/nvim
tilder del --all
tilder del .bashrc --purge
```

Options:

| Flag        |Short | Description                                   |
|-------------|------|-----------------------------------------------|
| `--all`     | `-a` | Delete all managed files                      |
| `--dry-run` | `-n` | Preview changes                               |
| `--force`   | `-f` | Skip confirmation prompts                     |
| `--purge`   | `-p` | Permanently delete instead of moving to trash |
| `--quiet`   | `-q` | Suppress output                               |

Behavior:

* Removes the symlink from `$HOME` if it exists
* Deletes the file from the repository
* Default mode tries to send files to the system trash
* `--purge` permanently removes repository files without trash
* Confirms before acting on a directory target unless `--force` is passed
* If no target is passed, Tilder opens an interactive picker
* Auto-commits the repository when `git.auto_commit = true`

---

### `tilder sync`

Synchronizes the repository with its configured Git remote in both directions.

```sh
tilder sync
tilder sync --dry-run
tilder sync --force
```

Options:

| Flag        |Short | Description                                           |
|-------------|------|-------------------------------------------------------|
| `--dry-run` | `-n` | Preview pull / merge / push actions without executing |
| `--force`   | `-f` | Pass `--force` to the final `git push`                |
| `--quiet`   | `-q` | Suppress output                                       |

Behavior:

* Uses the current branch dynamically
* Uses the branch tracking remote and upstream branch from Git config
* Fetches from the tracked remote before deciding what to do
* If only local commits exist, pushes them
* If only remote commits exist, performs a fast-forward pull
* If both local and remote commits exist, simulates a merge first
* Aborts safely and reports conflicting files when a merge conflict would occur
* Uses the saved Git availability from Tilder config instead of probing `PATH` on every run

---

### `tilder doctor`

Runs a health check against the Tilder environment and reports any issues found.

```sh
tilder doctor
```

Checks performed:

| Check       | What is verified                                                                   |
|-------------|------------------------------------------------------------------------------------|
| Repository  | Repository directory exists                                                        |
| Config      | Config file exists at expected path                                                |
| Git         | Repository is a Git repo and the working tree has no pending or untracked changes  |
| Permissions | Repository and managed files are accessible                                        |
| Disk        | Repository total size                                                              |
| Symlinks    | All managed symlinks are correct; reports broken or missing links                  |

Output example:

```text
Checking environment...

✓ Repository    OK
✓ Config        OK
✓ Git           OK
✓ Permissions   OK
✓ Disk          OK (42.3 KB)
✓ Symlinks      OK

All checks passed
```

---

### `tilder completions`

Generate shell completion scripts for various shells.

```sh
tilder completions bash
tilder completions zsh
tilder completions fish
```

Argument:

The shell to generate completions for: `bash`, `zsh`, or `fish`.

Installation:

**Bash:**

```sh
tilder completions bash >> ~/.bash_completion
```

**Zsh (Oh My Zsh):**

```sh
tilder completions zsh > ~/.oh-my-zsh/completions/_tilder
```

**Zsh (vanilla):**

Add the following to `~/.zshrc`:

```sh
fpath=(~/.zfunc $fpath)
autoload -Uz compinit && compinit
```

Then install the completions:

```sh
tilder completions zsh > ~/.zfunc/_tilder
```

Finally, restart your shell or run `exec zsh` for the changes to take effect.

**Fish:**

```sh
tilder completions fish > ~/.config/fish/completions/tilder.fish
```

Behavior:

* Generates and outputs shell-specific completion scripts
* No interactive installation — output is printed to stdout for you to redirect or pipe
* Each shell has its own completion script format and installation location

---

### `tilder info`

Displays project metadata.

```sh
tilder info credits
tilder info license
```

Modes:

| Mode      | Output                                                                     |
|-----------|----------------------------------------------------------------------------|
| `credits` | Build metadata, repository URL, license, commit hash, maintainer, homepage |
| `license` | Installed license text, opened through a pager when available              |
