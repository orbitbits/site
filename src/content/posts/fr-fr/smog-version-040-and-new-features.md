---
title: "Smog 0.4.0 — open source, effacements plus sûrs et fenêtre intégrée"
description: "Smog 0.4.0 est un logiciel libre sous GPL-3.0. Il refuse les cibles dangereuses, signale chaque échec, affiche un aperçu, vérifie son travail et efface des disques entiers avec des contrôles stricts."
author_description: "Fondateur et CEO d’OrbitBits, où il dirige la vision stratégique, l’orientation technique et le développement des produits de l’organisation. Il est à l’origine de la conception et de la création des premiers projets de l’entreprise, dont Tildr, Smog, SeedCTL et ARGVUS. Diplômé en analyse et développement de systèmes, il compte plus de 10 ans d’expérience en développement logiciel, avec une spécialisation en architecture, en ingénierie et dans la création de solutions technologiques."
source_hash: "f1766e8903c4"
---

Smog 0.4.0 est disponible. C’est la mise à jour la plus importante depuis la première version : le code source est public, l’outil est plus strict sur les cibles qu’il accepte et il vous indique exactement ce qu’il a fait et ce qu’il n’a pas pu faire.

## Smog est désormais open source

Smog est désormais un logiciel libre sous **GPL-3.0**. Vous pouvez lire, compiler, modifier et partager le code, disponible dans le [dépôt public](https://github.com/orbitbits/smog).

Un outil qui détruit des données exige une grande confiance. Le code étant ouvert, vous pouvez vérifier comment il choisit ses cibles, ce qu’il écrit et quand il refuse de continuer. Le nom et le logo de Smog restent réservés selon la [politique de marque](https://github.com/orbitbits/smog/blob/main/TRADEMARK_POLICY.md).

## Des cibles plus sûres

Un chemin mal saisi ne devrait pas vous coûter un système. Avant toute écriture, Smog applique désormais des règles plus strictes :

- **Les liens symboliques ne sont jamais suivis.** Le lien est supprimé et le fichier vers lequel il pointe reste intact.
- **Les chemins critiques sont refusés :** `/`, votre répertoire personnel et tous les répertoires situés au-dessus.
- **Les points de montage imbriqués sont ignorés** lorsque la cible est un dossier.
- **Les périphériques en cours d’utilisation sont refusés,** y compris ceux situés sous des couches LUKS, LVM et RAID.
- **Root n’est accepté que pour les périphériques blocs.** Les fichiers et les dossiers sont traités avec votre utilisateur habituel.

## Vérifiez avant d’exécuter

La nouvelle option `--dry-run` liste ce qui serait détruit sans rien modifier :

```text
$ smog reports --dry-run
  smog — Secure Data Erasure
  Scanning file(s)...
  reports/notes.txt  2 B
  reports/clients.csv  8.91 KiB
  reports/q3-draft.pdf  47.08 KiB
  ✓ Dry run: 3 file(s) (55.99 KiB), 0 other entries and 1 directories. Nothing was changed.
```

## Nouvelles options

| Option | Rôle |
|---|---|
| `--dry-run` | Montre ce qui serait fait sans rien modifier |
| `--verify` | Relit la dernière passe et la compare avant de supprimer le fichier |
| `--keep` | Écrase le contenu mais conserve le fichier, avec la même taille |
| `--force` | Détruit aussi les fichiers en lecture seule qui vous appartiennent |
| `--free-space <DIR>` | Écrase l’espace libre du système de fichiers qui contient `DIR` |
| `--json` | Écrit un rapport JSON sur la sortie standard, pour les scripts |
| `--completions <SHELL>` | Affiche un script de complétion pour votre shell |

Par exemple, cinq passes avec vérification de la dernière :

```sh
smog secret.txt -n 5 --verify
```

## L’effacement de disques entiers quitte le stade expérimental

L’effacement d’un périphérique bloc est désormais une fonction stable, conçue autour d’une idée : vous devez être certain du disque que vous allez effacer.

- Smog affiche le modèle, la taille et les partitions du périphérique, puis vous demande de saisir une phrase de confirmation.
- Les périphériques en lecture seule, vides ou en cours d’utilisation sont refusés.
- En mode discard, Smog lit ensuite des échantillons du périphérique. Si les anciennes données sont encore lisibles, l’effacement échoue au lieu d’annoncer une réussite.

> **Avertissement :** l’effacement d’un disque est irréversible. Exécutez d’abord `smog /dev/sdX --dry-run` et vérifiez le périphérique affiché.

## Une fenêtre intégrée

Smog reste un outil en ligne de commande et dispose désormais d’une fenêtre facultative pour la confirmation, la progression et les résultats :

```sh
SMOG_USE_GUI=1 smog ~/my_folder
```

La fenêtre fait partie de Smog et remplace les boîtes de dialogue Zenity. Le travail ne commence qu’après l’ouverture de la fenêtre : l’absence d’affichage ne détruit donc jamais rien. Fermer la fenêtre arrête l’opération, et le rapport l’indique.

## Des résultats fiables

Chaque échec est désormais signalé, et le code de sortie reflète ce qui s’est passé :

- `0` : tout a été effectué ;
- `1` : quelque chose a échoué, a été ignoré ou annulé ;
- `2` : utilisation incorrecte.

Associé à `--json`, cela rend Smog fiable dans les scripts et les nettoyages planifiés.

## Plus rapide, sur plus de machines

Cette version renomme chaque fichier une seule fois, synchronise moins souvent les données sur le disque et génère les données aléatoires en espace utilisateur. Le binaire n’exige plus de processeur avec AVX2 et fonctionne donc sur des machines x86_64 plus anciennes.

## Avant la mise à jour

Si vous utilisez Smog dans des scripts, vérifiez ces changements :

- `-n` est désormais le nombre **exact** de passes. La valeur par défaut est de 3 pour les fichiers et de 1 pour les périphériques et l’espace libre.
- `SMOG_USE_ZENITY` est remplacée par `SMOG_USE_GUI`.
- `*` ne correspond plus aux fichiers cachés.
- Les échecs renvoient un code de sortie différent de zéro : un script qui les ignorait peut donc désormais s’arrêter.

## Connaître les limites

Aucun logiciel ne peut promettre que toutes les copies de vos données ont disparu. Les SSD conservent des blocs de réserve que l’écrasement n’atteint pas, et des systèmes de fichiers comme btrfs et zfs écrivent les nouvelles données dans d’autres blocs : d’anciens contenus et des instantanés peuvent donc subsister. Smog vous avertit lorsqu’un fichier se trouve sur l’un d’eux. La [documentation](/smog/documentation/) explique chaque cas.

Pour un stockage contenant des données sensibles, associez Smog au chiffrement complet du disque.

## Obtenir Smog 0.4.0

Sur toute distribution Linux, en `x86_64` :

```sh
curl -fsSL https://orbitbits.com/smog/linux.sh | sh
```

Smog est aussi disponible sous forme de paquet pour Debian, Ubuntu, Fedora et Arch Linux. Sur Arch Linux, vous pouvez désormais choisir entre l’AUR et le [nouveau dépôt OrbitBits pour pacman](/blog/orbitbits-packages-for-arch-linux/).

Les binaires, les sommes de contrôle signées et la liste complète des changements se trouvent sur la [page des versions](https://github.com/orbitbits/smog/releases/tag/v0.4.0).

[Installer Smog](/smog/#install){:.orbitbits-btn .orbitbits-btn--dark}
[Lire la documentation](/smog/documentation/){:.orbitbits-btn .orbitbits-btn--dark-outline}
