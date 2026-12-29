---
title: "Tildr 0.4.0: Änderungen sehen, verstehen und zurücknehmen"
description: "Tildr 0.4.0 bringt acht neue Befehle. Vergleiche Dateien, mache Vorgänge rückgängig, halte Geheimnisse von Git fern und lass jeden Rechner sein Profil wählen."
author_description: "Gründer und CEO von OrbitBits, wo er die strategische Ausrichtung, die technische Richtung und die Produktentwicklung der Organisation verantwortet. Er hat die ersten Projekte des Unternehmens konzipiert und geschaffen, darunter Tildr, Smog, SeedCTL und ARGVUS. Er hat einen Abschluss in Systemanalyse und -entwicklung und verfügt über mehr als 10 Jahre Erfahrung in der Softwareentwicklung mit den Schwerpunkten Architektur, Engineering und Entwicklung technischer Lösungen."
source_hash: "c7eed317e1d6"
---

Tildr 0.4.0 ist ab sofort verfügbar. Version 0.3.4 hat deine Dateien sicherer gemacht. Diese hilft dir zu verstehen, was mit ihnen passiert, und bietet einen Weg zurück, wenn etwas schiefgeht. Sie bringt acht neue Befehle und verbessert viele, die du bereits nutzt.

> **Nutzt du Tildr in Skripten?** Lies **Vor dem Update**. `tildr add` hält jetzt an, wenn eine Datei wie ein Geheimnis aussieht.

## Sehen, was sich geändert hat, und warum

- **`tildr diff`** vergleicht dein Home-Verzeichnis mit dem Repository. Mit zwei `--profile`-Optionen vergleicht der Befehl zwei Profile miteinander.
- **`tildr why`** erklärt eine Datei: welches Profil aktiv ist, welche Kopie verwendet wird und welche dadurch verdeckt werden.
- **`tildr log`** zeigt den Verlauf einer Datei anhand ihres Pfads im Home-Verzeichnis, auch nachdem sie gelöscht wurde.

## Eine Änderung behalten oder zurücknehmen

Manche Programme ersetzen den Link beim Speichern ihrer Einstellungen durch eine normale Datei. Bisher blieb nur, diese Datei mit der Kopie aus dem Repository zu überschreiben. Jetzt entscheidest du:

```sh
tildr diff ~/.gitconfig
tildr adopt ~/.gitconfig
```

`tildr adopt` behält die Version aus deinem Home-Verzeichnis, verschiebt sie ins Repository und legt den Link neu an.

Wenn du es dir anders überlegst, macht **`tildr undo`** den letzten Vorgang rückgängig, den Tildr als Commit gespeichert hat. Der Befehl fügt einen neuen Commit hinzu, statt den Verlauf umzuschreiben, und ist deshalb auch nach einer Synchronisierung sicher.

**`tildr prune`** rundet das Ganze ab: Der Befehl entfernt Links zu Dateien, die nicht mehr im Repository sind.

## Geheimnisse werden rechtzeitig gestoppt

`tildr add` sucht jetzt nach privaten Schlüsseln, Zugriffstoken und Dateien wie `.env` und `.netrc`, bevor etwas verschoben wird. Du kannst abbrechen, die Datei verschlüsseln oder sie unverändert hinzufügen. Um sie direkt zu verschlüsseln, verwende `--secret`:

```sh
tildr add --secret ~/.netrc
tildr secret status
```

**`tildr secret status`** zeigt dir, welche Geheimnisse sich seit der letzten Verschlüsselung geändert haben, ohne nach einer Passphrase zu fragen.

## Jeder Rechner findet sein Profil

Beschreibe deine Rechner einmal, und Tildr wählt auf jedem das passende Profil anhand von Hostname, Betriebssystem oder Umgebungsvariable:

```sh
tildr profile match work --host 'work-*'
```

Ein mit `tildr profile set` gewähltes Profil hat weiterhin Vorrang. Führe `tildr profile set --auto` aus, um wieder den Regeln zu folgen.

## Eigene Befehle ausführen

**`tildr hook`** führt einen Befehl aus, nachdem Tildr deine Links aktualisiert oder Änderungen von einem anderen Rechner erhalten hat, zum Beispiel um ein Programm neu zu laden:

```sh
tildr hook add apply 'tmux source-file ~/.tmux.conf'
```

Hooks werden mit deinem Repository übertragen, laufen auf einem neuen Rechner aber erst, wenn du sie dort mit `tildr hook approve` freigibst.

## Weitere Verbesserungen

- **`tildr config`** liest und ändert die Einstellungen und prüft jeden Wert vor dem Speichern.
- **`tildr backup restore`** stellt eine Sicherung wieder her und behält eine Kopie des aktuellen Repositorys.
- **`tildr doctor --fix`** repariert fehlende und veraltete Links.
- **`tildr suggest --add`** lässt dich die vorgeschlagenen Dateien aus einer Liste wählen und kennt jetzt mehr Programme.
- **`tildr git`** führt jeden Git-Befehl in deinem Repository aus.
- `list`, `stats`, `doctor`, `profile list` und `apply --check` akzeptieren `--json`.
- Die Shell-Vervollständigung schlägt jetzt deine Dateien, Profile und Gruppen vor.

Außerdem haben wir die [Dokumentation](/tildr/documentation/) überarbeitet und neu gegliedert.

## Vor dem Update

- **Skripte und Dateimanager-Plugins:** Ohne Terminal lehnt `tildr add` eine Datei ab, die wie ein Geheimnis aussieht, und ändert nichts. Verwende `--secret`, um sie zu verschlüsseln, oder `--allow-secrets`, um sie unverändert hinzuzufügen.
- **Shell-Vervollständigung:** Erzeuge das Skript mit `tildr completions` neu, um die neuen Vorschläge zu erhalten.
- **Profilregeln:** Aktualisiere alle deine Rechner, bevor du `tildr profile match` verwendest. Ältere Versionen können die Regeln löschen, wenn sie deine Profile ändern.

## Tildr 0.4.0 installieren

Unter Linux:

```sh
curl -fsSL https://orbitbits.com/tildr/linux.sh | sh
```

Unter macOS:

```sh
curl -fsSL https://orbitbits.com/tildr/macos.sh | sh
```

Wenn du Tildr aus den OrbitBits-Repositorys für APT, RPM oder [pacman](/blog/orbitbits-packages-for-arch-linux/) installiert hast, kommt die neue Version mit den normalen Systemupdates.

Binärdateien, signierte Prüfsummen und die Liste der Änderungen findest du auf der [Release-Seite](https://github.com/orbitbits/tildr/releases/tag/v0.4.0).

[Tildr installieren](/tildr/#install){:.orbitbits-btn .orbitbits-btn--dark}
[Dokumentation lesen](/tildr/documentation/){:.orbitbits-btn .orbitbits-btn--dark-outline}
