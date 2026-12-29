---
title: "Tildr 0.3.4 schützt deine Dateien und Geheimnisse besser"
description: "Tildr 0.3.4 behebt 29 Probleme. Es bewahrt Dateien, die es nicht verwaltet, speichert den echten Inhalt deiner Geheimnisse, synchronisiert sicher und führt ein aktives Profil pro Rechner."
author_description: "Gründer und CEO von OrbitBits, wo er die strategische Ausrichtung, die technische Richtung und die Produktentwicklung der Organisation verantwortet. Er hat die ersten Projekte des Unternehmens konzipiert und geschaffen, darunter Tildr, Smog, SeedCTL und ARGVUS. Er hat einen Abschluss in Systemanalyse und -entwicklung und verfügt über mehr als 10 Jahre Erfahrung in der Softwareentwicklung mit den Schwerpunkten Architektur, Engineering und Entwicklung technischer Lösungen."
source_hash: "c83f7ad9eb72"
---

Tildr 0.3.4 ist ab sofort verfügbar. In dieser Version geht es nur um eines: deine Dateien. Wir haben jeden Befehl geprüft, der in deinem Home-Verzeichnis etwas verschiebt, ersetzt oder entfernt, und 29 Probleme beim Umgang mit Dateien, Geheimnissen und der Synchronisierung behoben.

> **Bewahrst du Geheimnisse in Tildr auf?** Lies **Vor dem Update**. Verschlüsselte Bündel aus Version 0.3.3 oder älter enthalten möglicherweise nicht den Inhalt deiner Dateien.

## Was Tildr nicht verwaltet, bleibt an seinem Platz

Einige Befehle gingen davon aus, dass alles, was sie in deinem Home-Verzeichnis fanden, zu Tildr gehört. Jetzt prüfen sie das zuerst:

- **`tildr restore`** ersetzt keine deiner normalen Dateien mehr. Der Befehl prüft alle Dateien, bevor er die erste verschiebt, und ändert bei einem Konflikt nichts.
- **`tildr unlink`**, **`tildr del`** und **`tildr group unlink`** entfernen nur symbolische Links, die auf dein Tildr-Repository zeigen. Links, die du für etwas anderes angelegt hast, bleiben erhalten.
- **`tildr add`** lehnt das gesamte Home-Verzeichnis, das Repository selbst und jedes Verzeichnis ab, das es enthält. Bei mehreren Dateien werden alle geprüft, bevor eine verschoben wird.
- **`tildr apply --force`** und **`tildr restore --force`** legen ersetzte Dateien in den Papierkorb, statt sie zu löschen.
- **`tildr profile del`** zeigt die Varianten, die von deinen gemeinsamen Dateien abweichen, fragt nach und verschiebt sie in den Papierkorb.

## Geheimnisse, die sich wirklich wiederherstellen lassen

Das ist die wichtigste Korrektur dieser Version. Wenn ein registriertes Geheimnis auch von Tildr verwaltet wurde, konnte das verschlüsselte Bündel den symbolischen Link statt der Datei enthalten. Auf einem neuen Rechner gab es dann nichts wiederherzustellen.

- Das Bündel speichert jetzt den **Inhalt** jeder Datei.
- Die Daten gehen direkt an GPG. Tildr schreibt kein temporäres unverschlüsseltes Archiv mehr in das Repository.
- **`tildr secret decrypt`** zeigt lokale Dateien, die abweichen, und fragt, bevor sie ersetzt werden.
- **`tildr sync`** behält das vorhandene Bündel, wenn auf dem Rechner ein Geheimnis fehlt, statt es durch ein unvollständiges zu ersetzen.
- **`tildr mv`** hält die Registrierung und das Bündel mit dem neuen Pfad in Einklang.

## Synchronisierung ohne Überraschungen

- Ist ein Merge oder Rebase nicht abgeschlossen, hält Tildr an. Konfliktmarkierungen landen nicht mehr versehentlich in einem Commit, und deine manuelle Auflösung wird nicht rückgängig gemacht.
- Die erste Synchronisierung mit einem leeren Remote funktioniert jetzt.
- Bei einem Konflikt macht Tildr den selbst gestarteten Merge rückgängig und erklärt dir, wie du ihn löst.

## Ein aktives Profil pro Rechner

Das aktive Profil stand bisher in einer versionierten Datei. Wer auf dem Laptop `work` wählte, konnte damit nach einer Synchronisierung auch den Desktop umstellen. Die Auswahl bleibt jetzt auf jedem Rechner in `.tildr/local.json`, das Git ignoriert. Dein aktuelles Profil gilt weiter, bis du ein anderes wählst.

## Vergessene Links werden gefunden

Wurde eine Datei auf einem anderen Rechner gelöscht, blieb ihr defekter Link zurück, und kein Befehl bemerkte ihn. Tildr merkt sich jetzt die Links, die es anlegt: `tildr status` und `tildr doctor` melden die defekten, und `tildr apply` entfernt sie.

## Ergebnisse, auf die du dich verlassen kannst

- `tildr doctor` gibt einen Fehlerstatus zurück, wenn es ein Problem findet, und prüft auch deine Geheimnisse.
- `tildr status --json` gibt immer gültiges JSON aus und liefert einen Fehlerstatus, wenn etwas nicht stimmt.
- `tildr git status` meldet kein sauberes Repository mehr, wenn Git selbst fehlgeschlagen ist.

## Kleinere Korrekturen

- `-n` ist jetzt in jedem Befehl die Kurzform von `--dry-run`. Das alte `-d` funktioniert weiterhin.
- `tildr edit` akzeptiert Editoren mit Argumenten wie `code --wait` und prüft `VISUAL` vor `EDITOR`.
- `tildr cat` funktioniert mit Binärdateien.
- `tildr backup` nimmt die Uhrzeit in den Dateinamen auf, sodass ein zweites Backup am selben Tag das erste nicht ersetzt. Nur du kannst die Datei lesen.
- `tildr init` behält das Repository, das du bereits eingerichtet hattest.
- `tildr add --nolink` ignoriert jetzt genau die gewählte Datei und nicht andere mit demselben Namen.

## Vor dem Update

**Wenn du `tildr secret` verwendest,** erstelle das Bündel nach dem Update neu. Tu das auf einem Rechner, der die Originaldateien noch hat, und bevor du einen Computer löschst oder ersetzt:

```sh
tildr secret encrypt
tildr sync
```

Führe danach `tildr doctor` aus. Der Befehl warnt dich, wenn eine ältere Version ein unverschlüsseltes Archiv im Repository hinterlassen hat.

**Wenn du Tildr in Skripten verwendest,** denk daran, dass `tildr doctor` und `tildr status --json` jetzt einen Fehlerstatus liefern können. Ein Skript, das Probleme bisher ignorierte, kann daher anhalten.

## Tildr 0.3.4 installieren

Unter Linux:

```sh
curl -fsSL https://orbitbits.com/tildr/linux.sh | sh
```

Unter macOS:

```sh
curl -fsSL https://orbitbits.com/tildr/macos.sh | sh
```

Wenn du Tildr aus den OrbitBits-Repositorys für APT, RPM oder [pacman](/blog/orbitbits-packages-for-arch-linux/) installiert hast, kommt die neue Version mit den normalen Systemupdates.

Binärdateien, signierte Prüfsummen und die Liste der Änderungen findest du auf der [Release-Seite](https://github.com/orbitbits/tildr/releases/tag/v0.3.4).

[Tildr installieren](/tildr/#install){:.orbitbits-btn .orbitbits-btn--dark}
[Dokumentation lesen](/tildr/documentation/){:.orbitbits-btn .orbitbits-btn--dark-outline}
