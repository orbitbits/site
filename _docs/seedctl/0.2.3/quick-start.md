---
layout: doc
part: 0
section: Quick Start
menu: seedctl
version: "0.2.3"
doc_product: seedctl
logo: https://raw.githubusercontent.com/orbitbits/seedctl/refs/heads/main/.github/logo/compact/seedctl-text.svg
title: Quick Start
description: Install and start using SeedCTL in minutes.
date: 2026-04-16 19:49:43 -0300
tags: [CLI, Rust, Cryptocurrency, Seed Generator, Bip39, Multichain]
published: true
permalink: /seedctl/documentation/0.2.3/quick-start/
---

{% include assign.liquid %}

## Quick Start

**1 -** Manually download the latest binary version from:

[https://github.com/orbitbits/seedctl/releases](https://github.com/orbitbits/seedctl/releases){:target="_blank"}

...or simply use our installer script which will perform the installation in the binary paths of your operating system:

For [Linux](https://www.kernel.org/){:target="_blank"}, do the following:

```sh
bash <(curl -fsSL {{ url_full }}/seedctl/linux.sh)
```

Para [Windows](https://www.microsoft.com/windows/){:target="_blank"}:

```batch
iex (irm {{ url_full }}/seedctl/windows.ps1)

```

**2 -** After downloading, **DISCONNECT** from the internet.

> We recommend disconnecting manually, physically.

**3 -** In a trusted environment, run the binary `seedctl-[VERSION]-[SYSTEM]-x86_64`.

**4 -** Important: Read ALL the initial recommendations.

**5 -** Select `Create new wallet` or `Import existing wallet`.

**6 -** Choose entropy mode and enter/select passphrase.

**7 -** Select network and derivation options.

**8 -** Verify outputs before funding addresses.
