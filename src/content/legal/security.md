---
layout: legal_page
title: Security Policy
description: Security practices and vulnerability reporting guidelines for OrbitBits projects.
eyebrow: Security
updated_at: December 9, 2026
intro: This page describes how security vulnerabilities should be reported for OrbitBits projects and services.
published: true
permalink: /legal/security/
---

## Reporting a Vulnerability

If you find a security vulnerability in a {{ site_title }} project or service, please report it privately to [{{ email }}](mailto:{{ email }}). Do not open a public issue or disclose the details before it has been reviewed and addressed.

Include, when possible:

- the affected project, version and environment;
- a description of the problem and its impact;
- steps to reproduce it;
- a suggested fix.

Do not send other people's personal data, private keys or other secrets.

## What to Expect

We review legitimate reports, keep you informed and work toward a fix. These are volunteer and independent projects, so we do not promise fixed response times or offer a bug bounty. We are glad to credit reporters who wish to be named.

## Good-Faith Research

Test only on systems and data you own or are authorized to use. Avoid disrupting services or accessing other people's information.

## Scope

This policy covers official {{ site_title }} and ARGVUS repositories, websites and package repositories. Report problems in third-party dependencies to their maintainers.

## Package Signatures

Packages in our official repositories are signed with the {{ site_title }} key. Check that the fingerprint matches before trusting it:

```
DE28 149E 82A4 6E51 82C4  2E71 6FC4 9061 3020 3368
```

Setup instructions are at [packages.orbitbits.com](https://packages.orbitbits.com/).
