---
title: "Sicherheitsrichtlinie"
description: "Sicherheitspraktiken und Leitlinien zur Meldung von Schwachstellen in Projekten von OrbitBits."
intro: "Diese Seite beschreibt, wie Sicherheitslücken in Projekten und Diensten von OrbitBits gemeldet werden sollen."
source_hash: "5dd0ed53becc"
---

## Eine Schwachstelle melden

Wenn Sie eine Sicherheitslücke in einem Projekt oder Dienst von {{ site_title }} finden, melden Sie sie bitte vertraulich an [{{ email }}](mailto:{{ email }}). Eröffnen Sie kein öffentliches Issue und legen Sie die Einzelheiten nicht offen, bevor die Meldung geprüft und die Lücke behandelt wurde.

Geben Sie nach Möglichkeit an:

- das betroffene Projekt, die Version und die Umgebung;
- eine Beschreibung des Problems und seiner Auswirkungen;
- Schritte zur Reproduktion;
- einen Lösungsvorschlag.

Senden Sie keine personenbezogenen Daten anderer Personen, keine privaten Schlüssel und keine sonstigen Geheimnisse.

## Was Sie erwarten können

Wir prüfen berechtigte Meldungen, halten Sie auf dem Laufenden und arbeiten an einer Behebung. Es handelt sich um ehrenamtliche und unabhängige Projekte; daher sagen wir keine festen Reaktionszeiten zu und bieten kein Bug-Bounty-Programm an. Wer namentlich genannt werden möchte, den würdigen wir gern als Meldenden.

## Forschung in gutem Glauben

Testen Sie nur auf Systemen und mit Daten, die Ihnen gehören oder für deren Nutzung Sie berechtigt sind. Vermeiden Sie es, Dienste zu stören oder auf Informationen anderer Personen zuzugreifen.

## Geltungsbereich

Diese Richtlinie erfasst die offiziellen Repositorys, Websites und Paket-Repositorys von {{ site_title }} und ARGVUS. Melden Sie Probleme in Abhängigkeiten von Dritten an deren Maintainer.

## Paketsignaturen

Die Pakete in unseren offiziellen Repositorys sind mit dem Schlüssel von {{ site_title }} signiert. Prüfen Sie, ob der Fingerabdruck übereinstimmt, bevor Sie dem Schlüssel vertrauen:

```
DE28 149E 82A4 6E51 82C4  2E71 6FC4 9061 3020 3368
```

Die Einrichtungsanleitung finden Sie unter [packages.orbitbits.com](https://packages.orbitbits.com/).
