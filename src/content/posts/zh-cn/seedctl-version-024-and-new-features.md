---
title: "SeedCTL 0.2.4：冷签名、macOS 支持与 GPLv3 许可证"
description: "SeedCTL 0.2.4 引入面向 EVM 和 Bitcoin（PSBT）的离线冷签名、macOS 安装程序，并改用 GPLv3 许可证，进一步拓展其作为安全气隙钱包工具的角色。"
author_description: "OrbitBits 创始人兼 CEO，负责领导组织的战略愿景、技术方向和产品开发。公司最初的项目（包括 Tildr、Smog、SeedCTL 和 ARGVUS）均由他构思和创建。他拥有系统分析与开发学位，具备超过 10 年的软件开发经验，专注于架构、工程和技术解决方案的构建。"
source_hash: "59753c6090f7"
---

SeedCTL 0.2.4 现已发布，带来多项重要更新，将其能力从种子生成拓展到离线交易签名、平台支持和许可证调整。

## 冷签名（离线交易签名）

本次版本的重头功能是**冷签名**：在气隙隔离的机器上签署交易，而不让私钥暴露于联网环境。

### EVM（Ethereum、BSC、Polygon 等）

SeedCTL 现在支持使用 `alloy` crate 为任何兼容 EVM 的链签署未签名的原始交易十六进制数据。流程很简单：

1. 从仅观察钱包（如 Rabby、MetaMask）获取未签名交易的十六进制数据。
2. SeedCTL 从种子派生私钥。
3. 私钥使用指定的链 ID（例如 Ethereum 为 `1`，BSC 为 `56`）对该十六进制数据签名。
4. SeedCTL 输出已签名交易的十六进制数据，可直接广播。

这实现了完全离线的签名流程：在联网机器上构建并审阅交易，通过 USB 将未签名的十六进制数据传到气隙机器，用 SeedCTL 签名，再把签名后的十六进制数据带回去广播。

### Bitcoin（PSBT / BIP-174）

对于 Bitcoin，SeedCTL 采用 [BIP-174](https://github.com/bitcoin/bips/blob/master/bip-0174.mediawiki) 定义的 **PSBT（部分签名的比特币交易）** 标准。这与 Ledger、Trezor 等硬件钱包所用的协议相同，并可与 Electrum 无缝协作。

流程如下：

1. 在线钱包（如 Electrum）创建一个 `.psbt` 文件。
2. 将该文件传到气隙机器。
3. SeedCTL 读取 PSBT，使用派生出的私钥进行签名，并输出完整签名的 PSBT。
4. 将签名后的 PSBT 带回在线钱包进行广播。

这使 SeedCTL 在离线签名流程中成为硬件钱包的一个可行替代方案。

## macOS 安装程序

除现有的 Linux 和 Windows 选项外，SeedCTL 现在还提供官方的 macOS 安装脚本：

```shell
# Install
bash <(curl -fsSL https://orbitbits.com/seedctl/macos.sh)

# Uninstall
bash <(curl -fsSL https://orbitbits.com/seedctl/macos.sh) --uninstall
```

这一新增让 SeedCTL 覆盖了全部三大主流桌面平台，使更广泛的操作者能够使用。

## GPLv3 许可证

项目已改用 **GPLv3** 许可证，强化 SeedCTL 对软件自由的承诺，并确保所有修改版和分发版本保持开源。

## 其他改进

- **加固离线签名**：改进了冷签名流程中的终端处理和签名验证。
- **工作区致谢信息**：CLI 现在会在帮助输出中显示工作区致谢信息，以更好地体现署名。
- **跨平台发布构建**：CI 现在同时为 Linux、macOS 和 Windows 生成发布产物。
- **统一依赖版本**：工作区依赖已在整个项目中同步，以保证构建一致。
- **品牌更新**：项目标志字样已焕新。

## 版本归档

请从[官方发布页面](https://github.com/orbitbits/seedctl/releases)下载最新的二进制文件和校验和。
