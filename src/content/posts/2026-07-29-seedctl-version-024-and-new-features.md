---
layout: post # Do not change
banner: 2026-07-29-seedctl-version-024-and-new-features.png
title: "SeedCTL 0.2.4 — Cold Signing, macOS Support, and GPLv3 License"
description: "SeedCTL 0.2.4 introduces offline cold signing for EVM and Bitcoin (PSBT), a macOS installer, and a relicense to GPLv3 — expanding its role as a secure, air-gapped wallet tool."
date: 2026-07-29 15:49:47 -0300
author:
  avatar: https://williamcanin.github.io/assets/images/avatars/wcanin_back.png
  name: William C. Canin
  description: |
    Founder and CEO of OrbitBits, where he leads the organization’s strategic vision, technical direction, and product development. He is responsible for the conception and creation of the company’s initial projects, including Tildr, Smog, SeedCTL, and ARGVUS. He holds a degree in Systems Analysis and Development and has over 10 years of experience in software development, with a focus on architecture, engineering, and the creation of technological solutions. 
  socials:
    - title: Personal Page
      icon: bi bi-globe
      url: https://raw.githubusercontent.com/williamcanin/URL/refs/heads/main/content
    - title: GitHub
      icon: bi bi-github
      url: https://github.com/williamcanin
tags: [seedctl, cold-signing, offline-transaction, psbt, evm, macos]
update_date:
comments: true
published: true
---

SeedCTL 0.2.4 is now available, bringing several significant updates that expand its capabilities beyond seed generation into offline transaction signing, platform support, and licensing alignment.

## Cold Signing (Offline Transaction Signing)

The headline feature in this release is **cold signing** — the ability to sign transactions on an air-gapped machine without exposing the private key to a networked environment.

### EVM (Ethereum, BSC, Polygon, etc.)

SeedCTL now supports signing raw unsigned transaction hexes for any EVM-compatible chain using the `alloy` crate. The flow is straightforward:

1. Obtain the unsigned transaction hex from a watch-only wallet (e.g., Rabby, MetaMask).
2. SeedCTL derives the private key from the seed.
3. The private key signs the hex using the specified chain ID (e.g., `1` for Ethereum, `56` for BSC).
4. SeedCTL outputs the signed transaction hex, ready to be broadcast.

This enables a fully offline signing workflow: build and review the transaction on a connected machine, transfer the unsigned hex to the air-gapped machine via USB, sign with SeedCTL, and take the signed hex back to broadcast.

### Bitcoin (PSBT / BIP-174)

For Bitcoin, SeedCTL adopts the **PSBT (Partially Signed Bitcoin Transaction)** standard defined in [BIP-174](https://github.com/bitcoin/bips/blob/master/bip-0174.mediawiki). This is the same protocol used by hardware wallets like Ledger and Trezor, and works seamlessly with Electrum.

The flow:

1. The online wallet (e.g., Electrum) creates a `.psbt` file.
2. Transfer the file to the air-gapped machine.
3. SeedCTL reads the PSBT, applies the signature using the derived private key, and outputs a fully signed PSBT.
4. Take the signed PSBT back to the online wallet to broadcast.

This makes SeedCTL a viable alternative to hardware wallets for offline signing workflows.

## macOS Installer

SeedCTL now ships with an official macOS installer script, alongside the existing Linux and Windows options:

```shell
# Install
bash <(curl -fsSL https://orbitbits.com/seedctl/macos.sh)

# Uninstall
bash <(curl -fsSL https://orbitbits.com/seedctl/macos.sh) --uninstall
```

This addition brings SeedCTL to all three major desktop platforms, making it accessible to a wider range of operators.

## GPLv3 License

The project has been relicensed under **GPLv3**, reinforcing SeedCTL's commitment to software freedom and ensuring that all modifications and distributed versions remain open source.

## Additional Improvements

- **Harden offline signing** — Improved terminal handling and signature validation for cold signing workflows.
- **Workspace credits** — The CLI now displays workspace credits in help output for better attribution.
- **Cross-platform release builds** — CI now produces release assets for Linux, macOS, and Windows simultaneously.
- **Align dependency versions** — Workspace dependencies have been synchronized across the project for consistent builds.
- **Updated branding** — The project logotype has been refreshed.

## Release Archive

Download the latest binaries and checksums from the [official releases page](https://github.com/orbitbits/seedctl/releases).
