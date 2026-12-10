---
title: "Tildr ist jetzt verfügbar!"
description: "Verwalte und reproduziere dein HOME-Verzeichnis deklarativ."
author_description: "Gründer und CEO von OrbitBits, wo er die strategische Ausrichtung, die technische Richtung und die Produktentwicklung der Organisation verantwortet. Er hat die ersten Projekte des Unternehmens konzipiert und geschaffen, darunter Tildr, Smog, SeedCTL und ARGVUS. Er hat einen Abschluss in Systemanalyse und -entwicklung und verfügt über mehr als 10 Jahre Erfahrung in der Softwareentwicklung mit den Schwerpunkten Architektur, Engineering und Entwicklung technischer Lösungen."
source_hash: "b7f02f96bafd"
---

Dein Home-Verzeichnis ist nicht bloß ein Ordner.

Es ist deine Shell, dein Editor, deine Aliasse, deine Git-Identität, deine Gewohnheiten im Terminal, deine kleinen Skripte, deine rechnerspezifischen Anpassungen und all die kleinen Entscheidungen, durch die sich ein Computer wie deiner anfühlt.

Und wenn du schon einmal auf einen neuen Rechner umgezogen bist, ein System neu installiert oder versucht hast, dein Setup nach Monaten kleiner Änderungen nachzubauen, kennst du das Problem bereits: Dein `$HOME` wird langsam zu einem lebenden Gebilde, das schwer zu erklären, schwer zu kopieren und leicht zu verlieren ist.

**Tildr ist jetzt verfügbar und macht diesen Zustand zu einer bewussten Sache.**

Tildr ist eine schnelle Rust-CLI zur deklarativen Verwaltung deines Home-Verzeichnisses. Sie hilft dir, die wichtigen Teile von `$HOME` in ein Repository-gestütztes Setup zu überführen, das du prüfen, versionieren, synchronisieren und bei Bedarf erneut anwenden kannst.

Nicht als unordentlicher Haufen kopierter Dateien.
Nicht als privates Ritual, an das du dich von Grund auf erinnern musst.

Sondern als reproduzierbarer Zustand deines Home-Verzeichnisses.

## Warum es Tildr gibt

Dotfiles sind persönliche Infrastruktur.

Sie bestimmen, wie schnell sich dein Terminal öffnet, wie sich dein Editor verhält, wie deine Shell Befehle vervollständigt, wie deine Git-Commits signiert werden, wie deine Prompts aussehen und wie deine Werkzeuge miteinander sprechen. Trotzdem verwalten die meisten von uns diese Infrastruktur noch mit einer Mischung aus manuellen Kopien, halbfertigen Skripten, alten Notizen und Ordnern nach dem Motto „Das räume ich später auf“.

Tildr geht von einer anderen Idee aus:

**Dein Home-Verzeichnis sollte eine maßgebliche Quelle haben.**

Mit Tildr liegen die Dateien, die du verwalten willst, in einem Repository in deinem Home-Verzeichnis. Dein aktives `$HOME` erhält Symlinks, die auf dieses Repository zeigen. So bleibt deine eigentliche Konfiguration geordnet, versionierbar und portabel, während dein System die Dateien weiterhin genau dort sieht, wo es sie erwartet.

Du behältst das native Unix-Modell.
Du gewinnst einen kontrollierten Ablauf drumherum.

## Gebaut für Menschen, die wirklich im Terminal leben

Tildr ist für den täglichen Gebrauch gedacht, nicht nur für die erste Einrichtung.

Es ist ein Werkzeug, das du griffbereit halten kannst, während sich deine Umgebung weiterentwickelt: eine Konfigurationsdatei hinzufügen, sobald sie wichtig wird, prüfen, was verwaltet wird, Symlinks nach Änderungen reparieren, das Repository synchronisieren und weitermachen. Ziel ist nicht, deinen Workflow abstrakt wirken zu lassen. Ziel ist, ihn vorhersehbar zu machen.

Das zählt, wenn du Dinge wie diese verwaltest:

- Shell-Profile und Aliasse
- Editor-Konfiguration
- Einstellungen für Terminal und Prompt
- Git-Konfiguration
- Abläufe rund um SSH
- Skripte und kleine Hilfsprogramme
- rechnerspezifische Setup-Muster
- sensible Dateien, die einen bewussteren Umgang brauchen

Tildr ist besonders nützlich, wenn du mehr als einen Rechner nutzt, häufig neu installierst, Wert auf Reproduzierbarkeit legst oder einfach willst, dass dein Setup nicht länger von Gedächtnis und Glück abhängt.

## Was es nützlich macht

Tildr konzentriert sich auf die praktischen Details, durch die ein Dotfile-Manager zu deinem Standard wird, statt nur ein weiteres Experiment zu sein.

**Repository-gestützter Zustand**

Deine verwalteten Dateien liegen in einem echten Repository. Du kannst es prüfen, committen, Änderungen durchsehen, es pushen, klonen, sichern und verstehen, was passiert.

**Anwendung über Symlinks**

Tildr hält deine Dateien über Symlinks unter ihren gewohnten Pfaden in `$HOME` verfügbar. Werkzeuge müssen nichts Besonderes wissen. Deine Shell, dein Editor, dein Terminal und Git arbeiten wie erwartet weiter.

**Schnelle native CLI**

Tildr ist in Rust geschrieben und fühlt sich daher flink und direkt an. Es ist als kleines Werkzeug gebaut, das du oft und ohne Umstände ausführen kannst.

**Git-freundlicher Ablauf**

Dein Setup lässt sich leichter versionieren und synchronisieren. Statt dich zu fragen, auf welchem Rechner die neueste Fassung von `.zshrc` oder `nvim` liegt, kannst du deine Umgebung wie ein Projekt behandeln.

**Sichtbarkeit, wenn etwas abweicht**

Ein reproduzierbares Setup ist nur nützlich, wenn du siehst, wann es nicht mehr sauber ist. Mit Tildr kannst du verwaltete Dateien, fehlende Links, defekte Links und Zustände prüfen, die Aufmerksamkeit brauchen.

**Ausgelegt für Linux und macOS**

Wenn sich dein Workflow zwischen Unix-artigen Umgebungen bewegt, ist Tildr für diese Welt gemacht: `$HOME`, Symlinks, Git, Shell-Werkzeuge und Gewohnheiten, die im Terminal beginnen.

## Ein besserer Standard für Dotfiles

Der beste Dotfile-Manager ist nicht der mit der meisten Magie.

Es ist der, dem du genug vertraust, um ihn jeden Tag zu nutzen.

Tildr ist bewusst auf explizites Verhalten ausgelegt. Es verlangt nicht, dass du dein Home-Verzeichnis einem undurchsichtigen System überlässt. Es gibt dir ein Repository, ein klares Modell und Befehle, mit denen sich der Lebenszyklus deiner Dateien leichter steuern lässt.

Damit ist es ein starker Standard, wenn du Folgendes willst:

- eine saubere Art, deine wichtige Konfiguration zu sammeln
- ein reproduzierbares Setup für neue Rechner
- weniger manuelles Kopieren zwischen Systemen
- eine Git-gestützte Historie deiner Umgebung
- einen Ablauf, der nah am normalen Unix-Verhalten bleibt
- die Gewissheit, dass deine Dotfiles nicht überall verstreut sind

Sobald Tildr Teil deines Workflows ist, ähnelt das Einrichten eines neuen Rechners weniger der Archäologie und mehr dem Anwenden eines bekannten Zustands.

## Für Neuinstallationen, neue Rechner und dein künftiges Ich

Es gibt eine besondere Art von Frust, die erst auftritt, wenn du einen Rechner einrichtest und merkst, dass deine „echte“ Konfiguration nie festgehalten wurde.

Der fehlende Alias.
Das vergessene Editor-Plugin.
Das Git-Verhalten, das sich leicht falsch anfühlt.
Die Terminal-Einstellung, die du irgendwo geändert hast.
Die Shell-Datei, die auf einem Laptop existiert, auf dem anderen aber nicht.

Tildr ist für genau diesen Moment gebaut.

Es gibt deinem künftigen Ich einen Ort zum Nachsehen und einen Ablauf zum Wiederholen. Deine Umgebung kann zu etwas werden, das du mitnimmst, statt es aus dem Bauch heraus nachzubauen.

## Beginne mit den Dateien, die zählen

Du musst nicht dein gesamtes Home-Verzeichnis an einem dramatischen Nachmittag umziehen.

Beginne mit den Dateien, die du am häufigsten anfasst. Deine Shell-Konfiguration. Deine Git-Konfiguration. Deine Editor-Konfiguration. Deine Terminal-Einstellungen. Die Dinge, durch die ein neuer Rechner sofort benutzbar wirkt.

Dann lass dein Tildr-Repository mit deinem Workflow wachsen.

Kleine, prüfbare, bewusste Schritte sind der Sinn der Sache.

## Tildr ist jetzt verfügbar

Tildr ist jetzt als Teil der OrbitBits-Toolchain verfügbar.

Wenn deine Dotfiles noch über mehrere Rechner verstreut sind, von Hand kopiert werden oder in alten Setup-Skripten festhängen, ist jetzt ein guter Moment, ihnen ein richtiges Zuhause zu geben.

Mach dein `$HOME` deklarativ.
Mach es reproduzierbar.
Mach es ganz bewusst zu deinem.

[Tildr installieren](/tildr/#install){:.orbitbits-btn .orbitbits-btn--dark}
[Tildr entdecken](/tildr/){:.orbitbits-btn .orbitbits-btn--dark-outline}
