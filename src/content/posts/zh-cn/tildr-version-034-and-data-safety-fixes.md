---
title: "Tildr 0.3.4：更安全地保护你的文件和机密"
description: "Tildr 0.3.4 修复了 29 个问题。它会保留不归它管理的文件，保存机密文件的真实内容，安全地同步，并让每台机器拥有各自的活动配置。"
author_description: "OrbitBits 创始人兼 CEO，负责领导组织的战略愿景、技术方向和产品开发。公司最初的项目（包括 Tildr、Smog、SeedCTL 和 ARGVUS）均由他构思和创建。他拥有系统分析与开发学位，具备超过 10 年的软件开发经验，专注于架构、工程和技术解决方案的构建。"
source_hash: "c83f7ad9eb72"
---

Tildr 0.3.4 现已发布。这个版本只关注一件事：你的文件。我们检查了每一个会在主目录中移动、替换或删除内容的命令，修复了 Tildr 在处理文件、机密和同步时的 29 个问题。

> **你在 Tildr 中保存了机密吗？** 请阅读**升级之前**。由 0.3.3 或更早版本创建的加密包可能不包含文件的内容。

## 不归 Tildr 管理的文件保持原样

过去，一些命令会认为在主目录中找到的一切都属于 Tildr。现在它们会先检查：

- **`tildr restore`** 不再替换你自己的普通文件。它会在移动第一个文件之前检查所有文件，如有冲突则不做任何更改。
- **`tildr unlink`**、**`tildr del`** 和 **`tildr group unlink`** 只删除指向 Tildr 仓库的符号链接。你为其他用途创建的链接会被保留。
- **`tildr add`** 会拒绝整个主目录、仓库本身以及任何包含仓库的目录。处理多个文件时，它会先验证全部文件，然后才开始移动。
- **`tildr apply --force`** 和 **`tildr restore --force`** 会把被替换的文件移到回收站，而不是直接删除。
- **`tildr profile del`** 会列出与共享文件不同的变体，请求确认，然后将它们移到回收站。

## 真正可以恢复的机密

这是本版本最重要的修复。如果已登记的机密同时由 Tildr 管理，加密包中保存的可能是符号链接，而不是文件。在新机器上，就没有任何内容可以恢复。

- 加密包现在保存每个文件的**内容**。
- 数据直接传给 GPG。Tildr 不再在仓库中写入未加密的临时归档。
- **`tildr secret decrypt`** 会列出内容不同的本地文件，并在替换之前询问。
- **`tildr sync`** 在机器上缺少某个机密时会保留现有的加密包，而不是用不完整的包替换它。
- **`tildr mv`** 会让登记信息和加密包与新路径保持一致。

## 没有意外的同步

- 如果 merge 或 rebase 尚未完成，Tildr 会停止。冲突标记不会再被意外提交，你手动解决的结果也不会被撤销。
- 首次同步到空的远程仓库现在可以正常工作。
- 发生冲突时，Tildr 会撤销它发起的 merge，并告诉你如何解决。

## 每台机器各有活动配置

过去，活动配置保存在受版本控制的文件中，因此在笔记本上选择 `work` 后，同步也可能改变台式机。现在，这个选择保存在每台机器的 `.tildr/local.json` 中，Git 会忽略该文件。在你选择其他配置之前，当前配置会继续生效。

## 找出被遗忘的链接

过去，在另一台机器上删除文件后，失效的链接会留在原处，没有任何命令能发现它。现在 Tildr 会记录自己创建的链接：`tildr status` 和 `tildr doctor` 会报告失效的链接，`tildr apply` 会将其删除。

## 值得信赖的结果

- `tildr doctor` 发现问题时会返回错误状态，并且还会检查你的机密。
- `tildr status --json` 始终输出有效的 JSON，出现问题时返回错误状态。
- `tildr git status` 在 Git 本身失败时，不再报告仓库是干净的。

## 其他修复

- `-n` 现在是所有命令中 `--dry-run` 的简写。旧的 `-d` 仍然可用。
- `tildr edit` 支持带参数的编辑器，例如 `code --wait`，并且先检查 `VISUAL`，再检查 `EDITOR`。
- `tildr cat` 可以处理二进制文件。
- `tildr backup` 会在文件名中加入时间，因此同一天的第二次备份不会替换第一次。只有你能读取该文件。
- `tildr init` 会保留你已经配置的仓库。
- `tildr add --nolink` 现在只忽略你选择的那个文件，而不会忽略其他同名文件。

## 升级之前

**如果你使用 `tildr secret`，** 请在升级后重新生成加密包。请在仍保留原始文件的机器上操作，并且要在清除或更换任何电脑之前完成：

```sh
tildr secret encrypt
tildr sync
```

然后运行 `tildr doctor`。如果旧版本在仓库中留下了未加密的归档，它会发出警告。

**如果你在脚本中使用 Tildr，** 请注意 `tildr doctor` 和 `tildr status --json` 现在可能返回错误状态，因此过去忽略问题的脚本可能会停止。

## 获取 Tildr 0.3.4

在 Linux 上：

```sh
curl -fsSL https://orbitbits.com/tildr/linux.sh | sh
```

在 macOS 上：

```sh
curl -fsSL https://orbitbits.com/tildr/macos.sh | sh
```

如果你是从 OrbitBits 的 APT、RPM 或 [pacman](/blog/orbitbits-packages-for-arch-linux/) 仓库安装的 Tildr，新版本会随常规系统更新一起提供。

二进制文件、已签名的校验和以及更改列表位于[发布页面](https://github.com/orbitbits/tildr/releases/tag/v0.3.4)。

[安装 Tildr](/tildr/#install){:.orbitbits-btn .orbitbits-btn--dark}
[阅读文档](/tildr/documentation/){:.orbitbits-btn .orbitbits-btn--dark-outline}
