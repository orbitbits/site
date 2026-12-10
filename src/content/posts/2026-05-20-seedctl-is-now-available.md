---
layout: post # Do not change
banner: seedctl-banner.png
title: "SeedCTL is now available!"
description: "Cryptocurrency multichain wallet generator (currently supports dice-based 🎲 entropy)."
date: 2026-05-20 13:49:47 -0300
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
tags: [CLI, bitcoin, bip39, cryptocurrency, mnemonic-phrase, crypto, ethereum, bip84, wallet]
update_date:
comments: true
published: true
---

Wallet generation should never feel like a magic button.

SeedCTL is now available as a focused command-line tool for generating multichain cryptocurrency wallets with a workflow you can inspect, repeat, and trust more deliberately. It is built for people who want control over the important parts of wallet creation: where entropy comes from, how a mnemonic is produced or reused, which passphrase is involved, which derivation path is selected, and which network or account range is being generated.

Modern crypto tooling often hides those decisions behind friendly screens. That can be convenient, but it also makes serious operational work harder to verify. SeedCTL takes the opposite approach. It is designed for clear, reproducible execution, especially in offline or air-gapped environments where the machine doing sensitive work should not need network access.

The first release focuses on practical, inspectable wallet generation. SeedCTL currently supports dice-based entropy, making it possible to build a mnemonic from a physical random process that can be performed and reviewed outside the tool itself. From there, SeedCTL helps derive addresses across supported chains and standards, giving builders, auditors, long-term holders, and recovery operators a more controlled way to work with wallet material.

SeedCTL is not trying to be a trading app, a browser wallet, or a place to manage balances. It is intentionally narrower than that. Its job is to help you create and verify wallet outputs in a way that fits careful procedures: backup ceremonies, recovery planning, reproducible address derivation, cold storage preparation, and internal security workflows where every input should be known.

That focus matters. A seed phrase is one of the most sensitive pieces of information a person or organization can handle. SeedCTL is built around the idea that sensitive wallet operations should be quiet, local, and understandable. It does not need to transmit data, it is suitable for offline use, and it avoids turning key material into a background side effect of some larger application.

If your current wallet generation process feels too opaque, too hard to repeat, or too dependent on a single graphical tool, SeedCTL gives you a cleaner path: explicit inputs, deterministic outputs, and a CLI workflow that can become part of a real operational standard.

Use it carefully, verify outputs before funding addresses, and run sensitive workflows only in trusted offline environments. That is exactly the kind of discipline SeedCTL was made to support.

[Install SeedCTL](/seedctl/#install){:.orbitbits-btn .orbitbits-btn--dark}
[Explore SeedCTL](/seedctl/){:.orbitbits-btn .orbitbits-btn--dark-outline}
