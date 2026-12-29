---
title: "OrbitBits 软件包现已支持 Arch Linux"
description: "OrbitBits 现在拥有经过签名的 pacman 软件仓库。在 Arch Linux 上使用 pacman 安装 Smog 和 Tildr，并通过日常系统更新获取新版本。"
author_description: "OrbitBits 创始人兼 CEO，负责领导组织的战略愿景、技术方向和产品开发。公司最初的项目（包括 Tildr、Smog、SeedCTL 和 ARGVUS）均由他构思和创建。他拥有系统分析与开发学位，具备超过 10 年的软件开发经验，专注于架构、工程和技术解决方案的构建。"
source_hash: "31094939b9b8"
---

OrbitBits 现在为 Arch Linux 提供官方软件仓库。**Smog** 和 **Tildr** 是首批加入的两款产品：使用 `pacman` 安装它们，并通过日常系统更新获取新版本。

该仓库与我们已有的 APT 和 RPM 仓库并列，全部由 [packages.orbitbits.com](https://packages.orbitbits.com) 提供，并使用同一个 OrbitBits 密钥签名。

## 可用的软件包

| 软件包 | 版本 | 说明 |
|---|---|---|
| `smog` | 0.4.0 | 覆写文件、文件夹、可用空间和块设备 |
| `tildr` | 0.3.3 | 使用符号链接和 Git 管理并重现你的 HOME 目录 |

两个软件包都为 `x86_64` 构建。

## 配置软件仓库

你只需要配置一次。

**1. 下载 OrbitBits 密钥并核对指纹：**

```sh
curl -fsSL https://packages.orbitbits.com/keys/orbitbits.gpg -o /tmp/orbitbits.gpg
gpg --show-keys --with-fingerprint /tmp/orbitbits.gpg
```

仅当指纹与下面的内容完全一致时才继续：

```text
DE28 149E 82A4 6E51 82C4  2E71 6FC4 9061 3020 3368
```

**2. 将密钥添加到 pacman 并在本地签名：**

```sh
sudo pacman-key --add /tmp/orbitbits.gpg
sudo pacman-key --lsign-key DE28149E82A46E5182C42E716FC4906130203368
```

**3. 将软件仓库添加到 `/etc/pacman.conf`：**

```sh
curl -fsSL https://packages.orbitbits.com/arch/orbitbits.conf | sudo tee -a /etc/pacman.conf
```

**4. 更新系统并安装你需要的软件包：**

```sh
sudo pacman -Syu
sudo pacman -S smog tildr
```

此后，`sudo pacman -Syu` 会将 OrbitBits 软件包与系统的其余部分一起更新。

## 相同的二进制文件，经过签名

每个软件包都包含我们在该版本的 GitHub 发布中提供的同一个二进制文件。不会重新编译，安装过程中也不会下载任何内容。

软件包和仓库数据库均已签名，上面的配置使用 `SigLevel = Required`。如果软件包没有来自你所信任密钥的有效签名，pacman 会拒绝安装。

## 软件仓库还是 AUR？

AUR 软件包 `smog-bin` 和 `tildr-bin` 仍然可用，两种方式安装的是同一个程序。请选择适合你使用习惯的方式：

- **OrbitBits 软件仓库**：仅用 `pacman` 即可安装和更新，不会在你的机器上构建任何内容。
- **AUR**：适合已经在使用 AUR 助手，并且希望逐一检查 `PKGBUILD` 的用户。

两者同时只能安装一个。要从 AUR 迁移到软件仓库，请按上述步骤进行配置，然后安装新软件包。pacman 会询问是否删除旧软件包：

```sh
sudo pacman -S smog
sudo pacman -S tildr
```

Tildr 的配置和文件会保留在原处。

## 后续计划

Arch Linux 软件包现在已成为两款产品发布流程的一部分。Smog 和 Tildr 的新版本将从同一次发布同步提供给 APT、RPM 和 pacman。

如果有任何内容未按预期工作，请在 [Smog](https://github.com/orbitbits/smog/issues) 或 [Tildr](https://github.com/orbitbits/tildr/issues) 的仓库中提交 issue。

[了解 Smog](/smog/){:.orbitbits-btn .orbitbits-btn--dark}
[了解 Tildr](/tildr/){:.orbitbits-btn .orbitbits-btn--dark-outline}
