---
title: "Tildr 0.4.0：看清、理解并撤销更改"
description: "Tildr 0.4.0 带来八个新命令。你可以比较文件、撤销操作、在机密进入 Git 之前将其拦下，并让每台机器自动选择自己的配置。"
author_description: "OrbitBits 创始人兼 CEO，负责领导组织的战略愿景、技术方向和产品开发。公司最初的项目（包括 Tildr、Smog、SeedCTL 和 ARGVUS）均由他构思和创建。他拥有系统分析与开发学位，具备超过 10 年的软件开发经验，专注于架构、工程和技术解决方案的构建。"
source_hash: "c7eed317e1d6"
---

Tildr 0.4.0 现已发布。0.3.4 版本让你的文件更安全，这个版本则帮助你了解文件发生了什么，并在出现问题时提供退路。它带来八个新命令，并改进了许多你已经在使用的命令。

> **你在脚本中使用 Tildr 吗？** 请阅读**升级之前**。现在，如果文件看起来像机密，`tildr add` 会停止执行。

## 看清改了什么，以及为什么

- **`tildr diff`** 将主目录与仓库进行比较。使用两个 `--profile` 选项时，会比较两个配置。
- **`tildr why`** 解释一个文件的情况：哪个配置处于活动状态，正在使用哪个副本，以及哪些副本被它遮盖。
- **`tildr log`** 按文件在主目录中的路径显示其历史记录，即使文件已被删除。

## 保留更改，或者撤销

有些程序在保存设置时，会用普通文件替换链接。以前的解决办法是用仓库中的副本覆盖该文件。现在由你选择：

```sh
tildr diff ~/.gitconfig
tildr adopt ~/.gitconfig
```

`tildr adopt` 会保留主目录中的版本，将其移入仓库，并重新创建链接。

如果你改变主意，**`tildr undo`** 会撤销 Tildr 最近一次提交的操作。它会添加一个新提交，而不是改写历史，因此即使在同步之后使用也是安全的。

**`tildr prune`** 则会删除指向仓库中已不存在的文件的链接。

## 在入口处拦下机密

现在，`tildr add` 在移动任何内容之前，会先查找私钥、访问令牌，以及 `.env` 和 `.netrc` 之类的文件。你可以取消、加密该文件，或按原样添加。要直接加密，请使用 `--secret`：

```sh
tildr add --secret ~/.netrc
tildr secret status
```

**`tildr secret status`** 会告诉你哪些机密在上次加密之后发生了变化，而且不会要求输入密码短语。

## 每台机器找到自己的配置

只需描述一次你的机器，Tildr 就会根据主机名、操作系统或环境变量，在每台机器上选择合适的配置：

```sh
tildr profile match work --host 'work-*'
```

使用 `tildr profile set` 选择的配置仍然优先。运行 `tildr profile set --auto` 可重新遵循规则。

## 运行你自己的命令

**`tildr hook`** 会在 Tildr 更新链接或收到其他机器的更改之后运行命令，例如重新加载某个程序：

```sh
tildr hook add apply 'tmux source-file ~/.tmux.conf'
```

钩子会随仓库一起同步，但在新机器上，只有在你用 `tildr hook approve` 批准之后才会运行。

## 更多改进

- **`tildr config`** 可读取和更改设置，并在保存之前检查每个值。
- **`tildr backup restore`** 可恢复备份，并保留当前仓库的副本。
- **`tildr doctor --fix`** 可修复缺失和过时的链接。
- **`tildr suggest --add`** 让你从列表中选择建议的文件，现在还能识别更多程序。
- **`tildr git`** 可在你的仓库中运行任何 Git 命令。
- `list`、`stats`、`doctor`、`profile list` 和 `apply --check` 支持 `--json`。
- Shell 补全现在会提示你的文件、配置和分组。

我们还审阅并重新整理了[文档](/tildr/documentation/)。

## 升级之前

- **脚本和文件管理器插件：** 在没有终端的情况下，`tildr add` 会拒绝看起来像机密的文件，并且不做任何更改。使用 `--secret` 对其加密，或使用 `--allow-secrets` 按原样添加。
- **Shell 补全：** 请使用 `tildr completions` 重新生成脚本，以获得新的提示。
- **配置规则：** 在使用 `tildr profile match` 之前，请升级你的所有机器。旧版本在修改配置时可能会清除这些规则。

## 获取 Tildr 0.4.0

在 Linux 上：

```sh
curl -fsSL https://orbitbits.com/tildr/linux.sh | sh
```

在 macOS 上：

```sh
curl -fsSL https://orbitbits.com/tildr/macos.sh | sh
```

如果你通过 OrbitBits 的 APT、RPM 或 [pacman](/blog/orbitbits-packages-for-arch-linux/) 仓库安装了 Tildr，新版本会随常规系统更新一起到来。

二进制文件、已签名的校验和以及更改列表位于[发布页面](https://github.com/orbitbits/tildr/releases/tag/v0.4.0)。

[安装 Tildr](/tildr/#install){:.orbitbits-btn .orbitbits-btn--dark}
[阅读文档](/tildr/documentation/){:.orbitbits-btn .orbitbits-btn--dark-outline}
