---
title: "Smog 0.4.0 – Open Source, sichereres Löschen und integriertes Fenster"
description: "Smog 0.4.0 ist freie Software unter der GPL-3.0. Es verweigert gefährliche Ziele, meldet jeden Fehler, zeigt eine Vorschau, prüft seine Arbeit und löscht ganze Datenträger mit strengen Kontrollen."
author_description: "Gründer und CEO von OrbitBits, wo er die strategische Ausrichtung, die technische Richtung und die Produktentwicklung der Organisation verantwortet. Er hat die ersten Projekte des Unternehmens konzipiert und geschaffen, darunter Tildr, Smog, SeedCTL und ARGVUS. Er hat einen Abschluss in Systemanalyse und -entwicklung und verfügt über mehr als 10 Jahre Erfahrung in der Softwareentwicklung mit den Schwerpunkten Architektur, Engineering und Entwicklung technischer Lösungen."
source_hash: "f1766e8903c4"
---

Smog 0.4.0 ist ab sofort verfügbar. Es ist das größte Update seit der ersten Version: Der Quellcode ist öffentlich, das Werkzeug ist strenger bei dem, was es als Ziel akzeptiert, und es sagt dir genau, was es getan hat und was nicht möglich war.

## Smog ist jetzt Open Source

Smog ist jetzt freie Software unter der **GPL-3.0**. Du kannst den Code lesen, bauen, ändern und weitergeben. Er liegt im [öffentlichen Repository](https://github.com/orbitbits/smog).

Ein Werkzeug, das Daten vernichtet, verlangt viel Vertrauen. Mit offenem Quellcode kannst du prüfen, wie es seine Ziele auswählt, was es schreibt und wann es die Arbeit verweigert. Name und Logo von Smog bleiben gemäß der [Markenrichtlinie](https://github.com/orbitbits/smog/blob/main/TRADEMARK_POLICY.md) geschützt.

## Sicherere Ziele

Ein vertippter Pfad darf dich kein System kosten. Bevor Smog etwas schreibt, gelten jetzt strengere Regeln:

- **Symbolischen Links wird nie gefolgt.** Der Link wird entfernt, und die Datei, auf die er zeigt, bleibt unberührt.
- **Kritische Pfade werden abgelehnt:** `/`, dein Home-Verzeichnis und alle Verzeichnisse darüber.
- **Verschachtelte Einhängepunkte werden übersprungen,** wenn das Ziel ein Ordner ist.
- **Geräte in Benutzung werden abgelehnt,** auch solche unterhalb von LUKS-, LVM- und RAID-Schichten.
- **Root ist nur für Blockgeräte erlaubt.** Dateien und Ordner werden mit deinem normalen Benutzer bearbeitet.

## Erst ansehen, dann ausführen

Die neue Option `--dry-run` listet auf, was vernichtet würde, und ändert nichts:

```text
$ smog reports --dry-run
  smog — Secure Data Erasure
  Scanning file(s)...
  reports/notes.txt  2 B
  reports/clients.csv  8.91 KiB
  reports/q3-draft.pdf  47.08 KiB
  ✓ Dry run: 3 file(s) (55.99 KiB), 0 other entries and 1 directories. Nothing was changed.
```

## Neue Optionen

| Option | Funktion |
|---|---|
| `--dry-run` | Zeigt, was geschehen würde, ohne etwas zu ändern |
| `--verify` | Liest den letzten Durchgang zurück und vergleicht ihn, bevor die Datei entfernt wird |
| `--keep` | Überschreibt den Inhalt, behält aber die Datei mit derselben Größe |
| `--force` | Vernichtet auch schreibgeschützte Dateien, die dir gehören |
| `--free-space <DIR>` | Überschreibt den freien Speicherplatz des Dateisystems, das `DIR` enthält |
| `--json` | Schreibt einen JSON-Bericht auf die Standardausgabe, für Skripte |
| `--completions <SHELL>` | Gibt ein Vervollständigungsskript für deine Shell aus |

Zum Beispiel fünf Durchgänge, der letzte davon geprüft:

```sh
smog secret.txt -n 5 --verify
```

## Das Löschen ganzer Datenträger ist nicht mehr experimentell

Das Löschen eines Blockgeräts ist jetzt eine stabile Funktion. Sie folgt einem Gedanken: Du sollst sicher sein, welchen Datenträger du gleich löschst.

- Smog zeigt Modell, Größe und Partitionen des Geräts an und verlangt dann, dass du einen Bestätigungssatz eintippst.
- Schreibgeschützte und leere Geräte sowie Geräte in Benutzung werden abgelehnt.
- Im Discard-Modus liest Smog anschließend Stichproben vom Gerät. Sind die alten Daten noch lesbar, schlägt der Vorgang fehl, statt einen Erfolg zu melden.

> **Warnung:** Das Löschen eines Datenträgers ist unwiderruflich. Führe zuerst `smog /dev/sdX --dry-run` aus und prüfe das angezeigte Gerät.

## Ein integriertes Fenster

Smog bleibt ein Kommandozeilenwerkzeug und hat jetzt ein optionales Fenster für Bestätigung, Fortschritt und Ergebnisse:

```sh
SMOG_USE_GUI=1 smog ~/my_folder
```

Das Fenster ist Teil von Smog und ersetzt die Zenity-Dialoge. Die Arbeit beginnt erst, nachdem sich das Fenster geöffnet hat. Fehlt eine grafische Anzeige, wird deshalb nie etwas vernichtet. Schließt du das Fenster, stoppt der Vorgang, und der Bericht hält das fest.

## Ergebnisse, auf die du dich verlassen kannst

Jeder Fehler wird jetzt gemeldet, und der Exit-Code zeigt, was passiert ist:

- `0`: alles wurde erledigt;
- `1`: etwas ist fehlgeschlagen, wurde übersprungen oder abgebrochen;
- `2`: ungültige Verwendung.

Zusammen mit `--json` wird Smog damit in Skripten und bei geplanten Bereinigungen verlässlich.

## Schneller, auf mehr Rechnern

Diese Version benennt jede Datei nur einmal um, synchronisiert seltener auf den Datenträger und erzeugt Zufallsdaten im Userspace. Außerdem benötigt das Binary keinen Prozessor mit AVX2 mehr und läuft damit auch auf älteren x86_64-Rechnern.

## Vor dem Update

Wenn du Smog in Skripten verwendest, prüfe diese Änderungen:

- `-n` ist jetzt die **genaue** Anzahl der Durchgänge. Standard sind 3 für Dateien und 1 für Geräte und freien Speicherplatz.
- `SMOG_USE_ZENITY` wurde durch `SMOG_USE_GUI` ersetzt.
- `*` erfasst keine versteckten Dateien mehr.
- Fehler liefern einen Exit-Code ungleich null. Ein Skript, das sie bisher ignoriert hat, kann jetzt also abbrechen.

## Kenne die Grenzen

Keine Software kann versprechen, dass jede Kopie deiner Daten verschwunden ist. SSDs halten Reserveblöcke vor, die das Überschreiben nicht erreicht, und Dateisysteme wie btrfs und zfs schreiben neue Daten in andere Blöcke. Alte Inhalte und Snapshots können daher bestehen bleiben. Smog warnt dich, wenn eine Datei auf einem davon liegt. Die [Dokumentation](/smog/documentation/) erklärt jeden Fall.

Kombiniere Smog bei Speichern mit sensiblen Daten mit einer vollständigen Festplattenverschlüsselung.

## Smog 0.4.0 installieren

Auf jeder Linux-Distribution, auf `x86_64`:

```sh
curl -fsSL https://orbitbits.com/smog/linux.sh | sh
```

Smog gibt es auch als Paket für Debian, Ubuntu, Fedora und Arch Linux. Unter Arch Linux kannst du jetzt zwischen dem AUR und dem [neuen OrbitBits-Repository für pacman](/blog/orbitbits-packages-for-arch-linux/) wählen.

Binaries, signierte Prüfsummen und die vollständige Liste der Änderungen findest du auf der [Release-Seite](https://github.com/orbitbits/smog/releases/tag/v0.4.0).

[Smog installieren](/smog/#install){:.orbitbits-btn .orbitbits-btn--dark}
[Dokumentation lesen](/smog/documentation/){:.orbitbits-btn .orbitbits-btn--dark-outline}
