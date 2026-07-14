---
layout: doc
part: 2
section: Execution Flow
menu: seedctl
version: "0.2.3"
doc_product: seedctl
logo: https://raw.githubusercontent.com/orbitbits/seedctl/refs/heads/main/.github/logo/compact/seedctl-text.svg
title: Execution Flow
description: Understanding the SeedCTL execution pipeline.
date: 2026-04-16 19:49:43 -0300
tags: [CLI, Rust, Cryptocurrency, Seed Generator, Bip39, Multichain]
published: true
permalink: /seedctl/documentation/0.2.3/execution-flow/
---

{% include assign.liquid %}

## Execution Flow

### Entropy Input

Manual dice for reproducibility or hybrid with system RNG for fresh generation.

### Mnemonic Stage

BIP39 12/24 words, optional passphrase, deterministic seed derivation.

### Path Selection

Choose chain, network, derivation style/path and address index range.

### Verification

Validate paths, keys and addresses against expected values before use.
