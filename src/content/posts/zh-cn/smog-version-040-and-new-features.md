---
title: "Smog 0.4.0：开源、更安全的擦除和内置窗口"
description: "Smog 0.4.0 是采用 GPL-3.0 许可证的自由软件。它会拒绝危险的目标，报告每一次失败，支持预览和校验，并在严格检查后擦除整块磁盘。"
author_description: "OrbitBits 创始人兼 CEO，负责领导组织的战略愿景、技术方向和产品开发。公司最初的项目（包括 Tildr、Smog、SeedCTL 和 ARGVUS）均由他构思和创建。他拥有系统分析与开发学位，具备超过 10 年的软件开发经验，专注于架构、工程和技术解决方案的构建。"
source_hash: "f1766e8903c4"
---

Smog 0.4.0 现已发布。这是首次发布以来最大的一次更新：源代码已经公开，工具对可接受的目标更加严格，并会准确告诉你它做了什么、没能做到什么。

## Smog 现已开源

Smog 现在是采用 **GPL-3.0** 许可证的自由软件。你可以在[公开仓库](https://github.com/orbitbits/smog)中阅读、构建、修改和分享代码。

销毁数据的工具需要很高的信任。源代码公开后，你可以查看它如何选择目标、写入什么内容，以及在什么情况下拒绝继续。Smog 的名称和徽标仍依据[商标政策](https://github.com/orbitbits/smog/blob/main/TRADEMARK_POLICY.md)保留权利。

## 更安全的目标处理

输错一个路径不应该让你失去整个系统。现在，Smog 在写入任何内容之前都会执行更严格的规则：

- **从不跟随符号链接**。只删除链接本身，它指向的文件保持不变。
- **拒绝关键路径**：`/`、你的主目录，以及主目录之上的所有目录。
- **跳过嵌套的挂载点**，适用于目标是文件夹的情况。
- **拒绝正在使用的设备**，包括位于 LUKS、LVM 和 RAID 层之下的设备。
- **仅在处理块设备时接受 root**。文件和文件夹由普通用户处理。

## 先查看，再执行

新的 `--dry-run` 选项会列出将被销毁的内容，但不做任何更改：

```text
$ smog reports --dry-run
  smog — Secure Data Erasure
  Scanning file(s)...
  reports/notes.txt  2 B
  reports/clients.csv  8.91 KiB
  reports/q3-draft.pdf  47.08 KiB
  ✓ Dry run: 3 file(s) (55.99 KiB), 0 other entries and 1 directories. Nothing was changed.
```

## 新选项

| 选项 | 作用 |
|---|---|
| `--dry-run` | 显示将要执行的操作，不做任何更改 |
| `--verify` | 在删除文件之前回读最后一遍写入的内容并进行比较 |
| `--keep` | 覆写内容但保留文件，大小不变 |
| `--force` | 同时销毁属于你的只读文件 |
| `--free-space <DIR>` | 覆写 `DIR` 所在文件系统的可用空间 |
| `--json` | 将 JSON 报告写入标准输出，供脚本使用 |
| `--completions <SHELL>` | 输出适用于你的 shell 的补全脚本 |

例如，覆写五遍并校验最后一遍：

```sh
smog secret.txt -n 5 --verify
```

## 整盘擦除结束实验阶段

擦除块设备现在是一项稳定功能，它围绕一个理念设计：你应当确切知道自己即将擦除的是哪块磁盘。

- Smog 会显示设备的型号、容量和分区，然后要求你输入一段确认短语。
- 拒绝只读设备、空设备和正在使用的设备。
- 在 discard 模式下，Smog 随后会读取设备的样本。如果仍能读到旧数据，操作会报告失败，而不是报告成功。

> **警告**：擦除磁盘不可撤销。请先运行 `smog /dev/sdX --dry-run`，并核对显示的设备。

## 内置窗口

Smog 仍然是命令行工具，现在还提供一个可选窗口，用于确认操作、显示进度和结果：

```sh
SMOG_USE_GUI=1 smog ~/my_folder
```

该窗口是 Smog 的一部分，取代了 Zenity 对话框。只有在窗口打开之后才会开始工作，因此缺少图形显示环境绝不会导致任何内容被销毁。关闭窗口会停止操作，报告中也会注明这一点。

## 值得信赖的结果

现在每一次失败都会被报告，退出状态也会反映实际结果：

- `0`：全部完成；
- `1`：有内容失败、被跳过或被取消；
- `2`：用法无效。

配合 `--json`，Smog 可以可靠地用于脚本和定时清理。

## 更快，支持更多机器

此版本对每个文件只重命名一次，减少了与磁盘的同步次数，并在用户空间生成随机数据。二进制文件也不再要求处理器支持 AVX2，因此可以在较旧的 x86_64 机器上运行。

## 升级之前

如果你在脚本中使用 Smog，请检查以下变更：

- `-n` 现在表示**准确的**覆写遍数。文件默认为 3，设备和可用空间默认为 1。
- `SMOG_USE_ZENITY` 已被 `SMOG_USE_GUI` 取代。
- `*` 不再匹配隐藏文件。
- 失败时会返回非零退出状态，因此以前忽略失败的脚本现在可能会停止。

## 了解局限

没有任何软件能够保证你的数据的所有副本都已消失。SSD 保留着覆写无法触及的备用块，btrfs 和 zfs 等文件系统会把新数据写入其他块，因此旧内容和快照可能仍然存在。如果文件位于这类存储上，Smog 会发出警告。[文档](/smog/documentation/)对每种情况都有说明。

对于存放敏感数据的存储设备，请将 Smog 与全盘加密结合使用。

## 获取 Smog 0.4.0

适用于任何 `x86_64` 的 Linux 发行版：

```sh
curl -fsSL https://orbitbits.com/smog/linux.sh | sh
```

Smog 还提供适用于 Debian、Ubuntu、Fedora 和 Arch Linux 的软件包。Arch Linux 用户现在可以在 AUR 和[全新的 OrbitBits pacman 软件仓库](/blog/orbitbits-packages-for-arch-linux/)之间选择。

二进制文件、已签名的校验和以及完整的变更列表请见[发布页面](https://github.com/orbitbits/smog/releases/tag/v0.4.0)。

[安装 Smog](/smog/#install){:.orbitbits-btn .orbitbits-btn--dark}
[阅读文档](/smog/documentation/){:.orbitbits-btn .orbitbits-btn--dark-outline}
