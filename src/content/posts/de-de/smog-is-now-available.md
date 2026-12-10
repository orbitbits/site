---
title: "Smog ist jetzt verfügbar!"
description: "Verwandle Daten in unlesbares Rauschen."
author_description: "Gründer und CEO von OrbitBits, wo er die strategische Ausrichtung, die technische Richtung und die Produktentwicklung der Organisation verantwortet. Er hat die ersten Projekte des Unternehmens konzipiert und geschaffen, darunter Tildr, Smog, SeedCTL und ARGVUS. Er hat einen Abschluss in Systemanalyse und -entwicklung und verfügt über mehr als 10 Jahre Erfahrung in der Softwareentwicklung mit den Schwerpunkten Architektur, Engineering und Entwicklung technischer Lösungen."
source_hash: "e654831d0108"
---


Eine Datei zu löschen ist nicht dasselbe, wie sie verschwinden zu lassen.

Die meisten Systeme sind sehr gut darin, Verweise zu entfernen. Eine Datei verschwindet aus dem Ordner, der Papierkorb sieht leer aus, und die Oberfläche sagt dir, dass die Arbeit erledigt ist. Doch unter dieser vertrauten Geste können weiterhin wiederherstellbare Spuren bleiben: auf der Festplatte, im freien Speicher, in alten Blöcken oder auf Speicherflächen, an die du längst nicht mehr denkst.

**Smog ist jetzt verfügbar und hilft dir, dieses Problem direkt anzugehen.**

Smog ist eine schnelle Rust-CLI für die kontrollierte Datenbereinigung. Sie ist für die Momente gedacht, in denen gewöhnliches Löschen nicht reicht und du sensible Daten auf eine explizite, von dir gesteuerte Weise in unlesbares Rauschen verwandeln willst.

Smog tut nicht so, als wäre Löschen schon Datenschutz.
Es behandelt Vernichtung als bewussten Arbeitsablauf.

## Warum es Smog gibt

Sensible Daten haben die Angewohnheit, ihren Nutzen zu überleben.

Temporäre Exporte. Wallet-Dateien. Private Notizen. Alte Zugangsdaten. Build-Artefakte. Kundenmaterial. Logs. Archive. Testdaten. Dinge, die „nur kurz“ auf einen USB-Stick kopiert und bis zum nächsten Aufräumen vergessen wurden.

Das Problem ist nicht nur, dass diese Dateien existieren. Das Problem ist, dass beiläufiges Entfernen ein falsches Gefühl von Sicherheit erzeugen kann.

Smog gibt es für Menschen, die für solche Momente ein schärferes Werkzeug wollen: eine CLI, die Dateien, Ordner, den Papierkorb und Speichergeräte gezielt überschreibt, statt sich auf den normalen Löschweg zu verlassen.

Sie ist für Anwender gebaut, die explizite Aktionen, sichtbaren Fortschritt und Werkzeuge bevorzugen, die sagen, was sie tun.

## Was Smog anders macht

Smog ist kein hübscherer Papierkorb-Button.

Es ist ein Werkzeug zur Datenbereinigung, das Informationen so überschreibt, dass das Verbleibende als Information nicht mehr brauchbar ist. Das Ergebnis ist digitaler Nebel: eine Fläche, auf der die ursprüngliche Struktur durch Rauschen ersetzt ist.

Damit ist Smog nützlich, wenn du Daten beseitigen musst, die sich mit gewöhnlichen Mitteln nicht wiederherstellen lassen sollen.

Mit Smog kannst du Löschen als kontrollierte Operation verstehen:

- das Ziel wählen
- den Aufwand wählen
- den Vorgang beobachten
- sensibles Material bewusst entfernen

Dieser Unterschied zählt. Aus „Ich habe es gelöscht“ wird „Ich habe es gezielt bereinigt“.

## Gebaut für sicherheitsbewusste Abläufe

Smog ist besonders nützlich, wenn du nah an sensiblem Material arbeitest: Sicherheitsforschung, Krypto-Abläufe, private Dokumente, Infrastrukturdateien, Entwicklungsartefakte oder jede Umgebung, in der alte Daten nicht länger als nötig liegen bleiben sollten.

Es ist für praktische Szenarien wie diese gedacht:

- einzelne sensible Dateien vernichten
- ganze Verzeichnisbäume bereinigen
- den Inhalt des Papierkorbs gezielter beseitigen
- Spuren von früher gelöschtem Material verringern
- Wechseldatenträger vor Weiterverwendung oder Entsorgung behandeln
- Aufräumroutinen rund um explizite Ziele aufbauen

Es geht nicht um Dramatik. Es geht um Kontrolle.

Wenn eine Datei wichtig genug ist, um sie zu schützen, sollte auch ihre Entfernung bewusst geschehen.

## Eine CLI, die nah beim Anwender bleibt

Smog setzt zuerst auf das Terminal, weil sensibles Aufräumen oft in Skripte, Checklisten und wiederholbare Abläufe gehört.

Du kannst es manuell nutzen, wenn du jetzt sofort etwas vernichten musst, oder es in deine Gewohnheiten rund um Exporte, temporäre Ordner, Wechseldatenträger und das Aufräumen nach sensiblen Aufgaben einbauen.

Es gibt dir einen Ablauf, der sich direkt anfühlt:

**Daten anvisieren. Operation starten. Beim Abschluss zusehen. Weitermachen.**

Damit passt Smog gut zu Menschen, die der Kommandozeile bereits als dem Ort vertrauen, an dem ernsthafte Arbeit passiert.

## Warum Rust hier zählt

Smog ist in Rust entwickelt, weil sich ein solches Werkzeug schnell, vorhersehbar und nativ anfühlen sollte.

Datenvernichtung sollte sich nicht wie ein fragiles Skript anfühlen, das aus alten Shell-Schnipseln zusammengeklebt wurde. Smog wird als fokussierte Binärdatei mit klarer Aufgabe ausgeliefert: explizite Ziele entgegennehmen und eine kontrollierte Bereinigung mit sichtbarer Rückmeldung durchführen.

So hast du ein Werkzeug, das du für den echten Einsatz bereithalten kannst, und nicht bloß einen Einmalbefehl, den du jedes Mal neu suchen musst, wenn etwas Sensibles entfernt werden soll.

## Mehr als Dateien

Smog ist auf unterschiedliche Bereiche des Aufräumens zugeschnitten.

Dateien und Verzeichnisse sind die offensichtlichen Ziele, aber sensible Spuren bleiben nicht immer ordentlich innerhalb des aktuellen Dateibaums. Wechseldatenträger brauchen möglicherweise eine gezielte Behandlung. Papierkorb-Verzeichnisse können zu einem stillen Stapel von Dingen werden, die „gelöscht“, aber nie wirklich als sensibel behandelt wurden.

Smog gibt diesen Fällen ein gemeinsames Denkmodell:

**Wenn die Daten nicht mehr lesbar sein sollen, verwandle sie in Rauschen.**

Das ersetzt nicht dein Urteilsvermögen. Speicherhardware, das Verhalten von SSDs, Details des Dateisystems, Backups, Snapshots und Cloud-Synchronisierung können alle beeinflussen, was „weg“ wirklich bedeutet. Aber Smog gibt dir einen stärkeren lokalen Bereinigungsablauf als gewöhnliches Löschen und hält diesen Ablauf explizit.

## Für das Aufräumen, das du nicht aufschieben solltest

Jeder technisch versierte Mensch hat einen Friedhof alter Dateien.

Das Archiv, das längst hätte entfernt werden sollen.
Der kopierte Schlüssel, der nur vorübergehend existieren sollte.
Der Datenbank-Dump von einem Test.
Das Dokument, das für eine schnelle Übertragung exportiert wurde.
Der Ordner, den du vor dem Löschen noch durchsehen wolltest.

Smog ist für den Moment, in dem du dieses Aufräumen nicht länger aufschiebst.

Es hilft dir, sensibles Material mit dem angemessenen Ernst zu entfernen, ohne daraus eine Zeremonie zu machen.

## Ein besserer Standard für sensibles Löschen

Smog soll nicht jeden normalen Löschvorgang ersetzen. Du brauchst kein Werkzeug zur Datenbereinigung für jede Cache-Datei oder jeden harmlosen Download.

Aber wenn die Daten zählen, ist Smog der bessere Standard.

Nutze es, wenn die Frage nicht lautet „Kann ich das vor dem Dateimanager verstecken?“, sondern „Kann ich die Wahrscheinlichkeit verringern, dass diese Information wiederherstellbar bleibt?“

Genau um diesen Perspektivwechsel geht es.

## Smog ist jetzt verfügbar

Smog ist jetzt als Teil der OrbitBits-Toolchain verfügbar.

Wenn dein Aufräumprozess bei sensiblem Material noch auf gewöhnlichem Löschen beruht, ist jetzt ein guter Zeitpunkt, deinem Ablauf ein stärkeres Werkzeug hinzuzufügen.

Verwandle Daten in unlesbares Rauschen.
Mach das Entfernen sensibler Daten zu einer bewussten Handlung.
Lass alte Spuren im Nebel verschwinden.


[Smog installieren](/smog/#install){:.orbitbits-btn .orbitbits-btn--dark}
[Smog entdecken](/smog/){:.orbitbits-btn .orbitbits-btn--dark-outline}
