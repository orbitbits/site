---
title: "SeedCTL 0.2.4 — Cold Signing, macOS-Unterstützung und GPLv3-Lizenz"
description: "SeedCTL 0.2.4 bringt Offline-Cold-Signing für EVM und Bitcoin (PSBT), ein Installationsskript für macOS und den Lizenzwechsel zu GPLv3 – und baut damit seine Rolle als sicheres Air-Gap-Wallet-Werkzeug aus."
author_description: "Gründer und CEO von OrbitBits, wo er die strategische Ausrichtung, die technische Richtung und die Produktentwicklung der Organisation verantwortet. Er hat die ersten Projekte des Unternehmens konzipiert und geschaffen, darunter Tildr, Smog, SeedCTL und ARGVUS. Er hat einen Abschluss in Systemanalyse und -entwicklung und verfügt über mehr als 10 Jahre Erfahrung in der Softwareentwicklung mit den Schwerpunkten Architektur, Engineering und Entwicklung technischer Lösungen."
source_hash: "59753c6090f7"
---

SeedCTL 0.2.4 ist jetzt verfügbar und bringt mehrere wesentliche Neuerungen, die seine Fähigkeiten über die Seed-Erzeugung hinaus erweitern: Offline-Signieren von Transaktionen, Plattformunterstützung und eine angepasste Lizenzierung.

## Cold Signing (Offline-Signieren von Transaktionen)

Die wichtigste Neuerung dieses Releases ist **Cold Signing** — die Möglichkeit, Transaktionen auf einem Air-Gap-Rechner zu signieren, ohne den privaten Schlüssel einer vernetzten Umgebung auszusetzen.

### EVM (Ethereum, BSC, Polygon usw.)

SeedCTL unterstützt jetzt mithilfe des Crates `alloy` das Signieren roher, unsignierter Transaktions-Hexstrings für jede EVM-kompatible Chain. Der Ablauf ist unkompliziert:

1. Hole den unsignierten Transaktions-Hexstring aus einer Watch-only-Wallet (z. B. Rabby, MetaMask).
2. SeedCTL leitet den privaten Schlüssel aus dem Seed ab.
3. Der private Schlüssel signiert den Hexstring mit der angegebenen Chain-ID (z. B. `1` für Ethereum, `56` für BSC).
4. SeedCTL gibt den signierten Transaktions-Hexstring aus, bereit zum Broadcast.

Das ermöglicht einen vollständig offline ablaufenden Signiervorgang: Transaktion auf einem vernetzten Rechner erstellen und prüfen, den unsignierten Hexstring per USB auf den Air-Gap-Rechner übertragen, mit SeedCTL signieren und den signierten Hexstring zum Broadcast zurückbringen.

### Bitcoin (PSBT / BIP-174)

Für Bitcoin übernimmt SeedCTL den Standard **PSBT (Partially Signed Bitcoin Transaction)**, der in [BIP-174](https://github.com/bitcoin/bips/blob/master/bip-0174.mediawiki) definiert ist. Es ist dasselbe Protokoll, das Hardware-Wallets wie Ledger und Trezor verwenden, und es funktioniert reibungslos mit Electrum.

Der Ablauf:

1. Die Online-Wallet (z. B. Electrum) erstellt eine `.psbt`-Datei.
2. Übertrage die Datei auf den Air-Gap-Rechner.
3. SeedCTL liest die PSBT, signiert sie mit dem abgeleiteten privaten Schlüssel und gibt eine vollständig signierte PSBT aus.
4. Bringe die signierte PSBT zum Broadcast zurück in die Online-Wallet.

Damit wird SeedCTL zu einer brauchbaren Alternative zu Hardware-Wallets für Offline-Signierabläufe.

## Installationsskript für macOS

SeedCTL wird jetzt mit einem offiziellen Installationsskript für macOS ausgeliefert, zusätzlich zu den bestehenden Optionen für Linux und Windows:

```shell
# Install
bash <(curl -fsSL https://orbitbits.com/seedctl/macos.sh)

# Uninstall
bash <(curl -fsSL https://orbitbits.com/seedctl/macos.sh) --uninstall
```

Damit ist SeedCTL auf allen drei großen Desktop-Plattformen verfügbar und für einen größeren Kreis von Anwendern zugänglich.

## GPLv3-Lizenz

Das Projekt steht jetzt unter der **GPLv3**. Das bekräftigt das Bekenntnis von SeedCTL zur Softwarefreiheit und stellt sicher, dass alle Änderungen und weitergegebenen Versionen Open Source bleiben.

## Weitere Verbesserungen

- **Gehärtetes Offline-Signieren** — Verbesserte Terminal-Behandlung und Signaturprüfung für Cold-Signing-Abläufe.
- **Workspace-Credits** — Die CLI zeigt die Workspace-Credits jetzt zur besseren Namensnennung in der Hilfeausgabe an.
- **Plattformübergreifende Release-Builds** — Die CI erzeugt jetzt gleichzeitig Release-Dateien für Linux, macOS und Windows.
- **Angeglichene Abhängigkeitsversionen** — Die Workspace-Abhängigkeiten wurden projektweit synchronisiert, für konsistente Builds.
- **Aktualisiertes Branding** — Der Logoschriftzug des Projekts wurde aufgefrischt.

## Release-Archiv

Lade die neuesten Binärdateien und Prüfsummen von der [offiziellen Release-Seite](https://github.com/orbitbits/seedctl/releases) herunter.
