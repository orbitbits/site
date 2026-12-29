---
title: "OrbitBits-Pakete sind jetzt für Arch Linux verfügbar"
description: "OrbitBits hat jetzt ein signiertes pacman-Repository. Installiere Smog und Tildr unter Arch Linux mit pacman und erhalte neue Versionen mit den normalen Systemupdates."
author_description: "Gründer und CEO von OrbitBits, wo er die strategische Ausrichtung, die technische Richtung und die Produktentwicklung der Organisation verantwortet. Er hat die ersten Projekte des Unternehmens konzipiert und geschaffen, darunter Tildr, Smog, SeedCTL und ARGVUS. Er hat einen Abschluss in Systemanalyse und -entwicklung und verfügt über mehr als 10 Jahre Erfahrung in der Softwareentwicklung mit den Schwerpunkten Architektur, Engineering und Entwicklung technischer Lösungen."
source_hash: "31094939b9b8"
---

OrbitBits hat jetzt ein offizielles Paket-Repository für Arch Linux. **Smog** und **Tildr** sind die ersten beiden Produkte darin: Installiere sie mit `pacman` und erhalte neue Versionen mit den normalen Systemupdates.

Das Repository ergänzt die bestehenden für APT und RPM. Alle werden über [packages.orbitbits.com](https://packages.orbitbits.com) bereitgestellt und mit demselben OrbitBits-Schlüssel signiert.

## Verfügbare Pakete

| Paket | Version | Beschreibung |
|---|---|---|
| `smog` | 0.4.0 | Überschreibt Dateien, Ordner, freien Speicherplatz und Blockgeräte |
| `tildr` | 0.3.3 | Verwaltet und reproduziert dein HOME-Verzeichnis mit symbolischen Links und Git |

Beide Pakete sind für `x86_64` gebaut.

## Repository einrichten

Das ist nur einmal nötig.

**1. Lade den OrbitBits-Schlüssel herunter und prüfe seinen Fingerabdruck:**

```sh
curl -fsSL https://packages.orbitbits.com/keys/orbitbits.gpg -o /tmp/orbitbits.gpg
gpg --show-keys --with-fingerprint /tmp/orbitbits.gpg
```

Fahre nur fort, wenn der Fingerabdruck genau so lautet:

```text
DE28 149E 82A4 6E51 82C4  2E71 6FC4 9061 3020 3368
```

**2. Füge den Schlüssel zu pacman hinzu und signiere ihn lokal:**

```sh
sudo pacman-key --add /tmp/orbitbits.gpg
sudo pacman-key --lsign-key DE28149E82A46E5182C42E716FC4906130203368
```

**3. Trage das Repository in `/etc/pacman.conf` ein:**

```sh
curl -fsSL https://packages.orbitbits.com/arch/orbitbits.conf | sudo tee -a /etc/pacman.conf
```

**4. Aktualisiere das System und installiere, was du brauchst:**

```sh
sudo pacman -Syu
sudo pacman -S smog tildr
```

Ab dann aktualisiert `sudo pacman -Syu` die OrbitBits-Pakete zusammen mit dem restlichen System.

## Dasselbe Binary, signiert

Jedes Paket enthält dasselbe Binary, das wir im GitHub-Release der jeweiligen Version veröffentlichen. Nichts wird neu kompiliert, und während der Installation wird nichts heruntergeladen.

Die Pakete und die Datenbank des Repositorys sind signiert, und die obige Konfiguration verwendet `SigLevel = Required`. pacman lehnt ein Paket ohne gültige Signatur eines Schlüssels ab, dem du vertraust.

## Repository oder AUR?

Die AUR-Pakete `smog-bin` und `tildr-bin` sind weiterhin verfügbar, und beide Wege installieren dasselbe Programm. Wähle den, der zu deinem Alltag passt:

- **OrbitBits-Repository:** Installation und Updates allein mit `pacman`, auf deinem Rechner wird nichts gebaut.
- **AUR:** passt, wenn du bereits einen AUR-Helfer nutzt und jedes `PKGBUILD` lieber selbst prüfst.

Es kann immer nur eines von beiden installiert sein. Um vom AUR zum Repository zu wechseln, richte es wie oben gezeigt ein und installiere das neue Paket. pacman fragt, ob das alte entfernt werden soll:

```sh
sudo pacman -S smog
sudo pacman -S tildr
```

Konfiguration und Dateien von Tildr bleiben, wo sie sind.

## Wie es weitergeht

Das Arch-Linux-Paket ist jetzt Teil des Release-Prozesses beider Produkte. Neue Versionen von Smog und Tildr kommen aus demselben Release zu APT, RPM und pacman.

Wenn etwas nicht wie erwartet funktioniert, eröffne ein Issue im Repository von [Smog](https://github.com/orbitbits/smog/issues) oder [Tildr](https://github.com/orbitbits/tildr/issues).

[Smog entdecken](/smog/){:.orbitbits-btn .orbitbits-btn--dark}
[Tildr entdecken](/tildr/){:.orbitbits-btn .orbitbits-btn--dark-outline}
