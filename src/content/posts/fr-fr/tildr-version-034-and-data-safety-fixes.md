---
title: "Tildr 0.3.4 protège mieux vos fichiers et vos secrets"
description: "Tildr 0.3.4 corrige 29 problèmes. Il préserve les fichiers qu’il ne gère pas, conserve le contenu réel de vos secrets, synchronise en toute sécurité et garde un profil actif par machine."
author_description: "Fondateur et CEO d’OrbitBits, où il dirige la vision stratégique, l’orientation technique et le développement des produits de l’organisation. Il est à l’origine de la conception et de la création des premiers projets de l’entreprise, dont Tildr, Smog, SeedCTL et ARGVUS. Diplômé en analyse et développement de systèmes, il compte plus de 10 ans d’expérience en développement logiciel, avec une spécialisation en architecture, en ingénierie et dans la création de solutions technologiques."
source_hash: "c83f7ad9eb72"
---

Tildr 0.3.4 est disponible. Cette version porte sur une seule chose : vos fichiers. Nous avons revu chaque commande qui déplace, remplace ou supprime quelque chose dans votre répertoire personnel, et corrigé 29 problèmes dans la façon dont Tildr traite les fichiers, les secrets et la synchronisation.

> **Vous conservez des secrets dans Tildr ?** Lisez **Avant la mise à jour**. Les archives chiffrées créées par la version 0.3.3 ou une version antérieure peuvent ne pas contenir le contenu de vos fichiers.

## Ce que Tildr ne gère pas reste en place

Certaines commandes supposaient que tout ce qu’elles trouvaient dans votre répertoire personnel appartenait à Tildr. Elles vérifient désormais d’abord :

- **`tildr restore`** ne remplace plus un fichier ordinaire qui vous appartient. La commande vérifie tous les fichiers avant de déplacer le premier et ne change rien en cas de conflit.
- **`tildr unlink`**, **`tildr del`** et **`tildr group unlink`** ne suppriment que les liens symboliques qui pointent vers votre dépôt Tildr. Les liens que vous avez créés pour autre chose sont conservés.
- **`tildr add`** refuse votre répertoire personnel entier, le dépôt lui-même et tout répertoire qui le contient. Avec plusieurs fichiers, la commande les valide tous avant d’en déplacer un seul.
- **`tildr apply --force`** et **`tildr restore --force`** envoient à la corbeille les fichiers remplacés au lieu de les supprimer.
- **`tildr profile del`** affiche les variantes qui diffèrent de vos fichiers partagés, demande confirmation et les déplace vers la corbeille.

## Des secrets que vous pouvez vraiment restaurer

C’est la correction la plus importante de cette version. Lorsqu’un secret enregistré était aussi géré par Tildr, l’archive chiffrée pouvait contenir le lien symbolique au lieu du fichier. Sur une nouvelle machine, il n’y avait rien à restaurer.

- L’archive contient désormais le **contenu** de chaque fichier.
- Les données vont directement à GPG. Tildr n’écrit plus d’archive temporaire non chiffrée dans le dépôt.
- **`tildr secret decrypt`** affiche les fichiers locaux qui diffèrent et demande confirmation avant de les remplacer.
- **`tildr sync`** conserve l’archive existante lorsqu’un secret manque sur la machine, au lieu de la remplacer par une archive incomplète.
- **`tildr mv`** garde l’enregistrement et l’archive en accord avec le nouveau chemin.

## Une synchronisation sans surprise

- Si un merge ou un rebase est inachevé, Tildr s’arrête. Les marqueurs de conflit ne sont plus validés par accident dans un commit, et votre résolution manuelle n’est pas annulée.
- La première synchronisation vers un dépôt distant vide fonctionne désormais.
- En cas de conflit, Tildr annule le merge qu’il a lancé et vous indique comment le résoudre.

## Un profil actif par machine

Le profil actif était enregistré dans un fichier versionné. Choisir `work` sur votre portable pouvait donc aussi changer votre ordinateur de bureau après une synchronisation. Le choix reste maintenant sur chaque machine, dans `.tildr/local.json`, que Git ignore. Votre profil actuel continue de fonctionner jusqu’à ce que vous en choisissiez un autre.

## Les liens oubliés sont détectés

Lorsqu’un fichier était supprimé sur une autre machine, son lien cassé restait en place et aucune commande ne le remarquait. Tildr enregistre désormais les liens qu’il crée : `tildr status` et `tildr doctor` signalent ceux qui sont cassés, et `tildr apply` les supprime.

## Des résultats fiables

- `tildr doctor` renvoie un code d’erreur lorsqu’il trouve un problème et vérifie aussi vos secrets.
- `tildr status --json` affiche toujours du JSON valide et renvoie un code d’erreur lorsque quelque chose ne va pas.
- `tildr git status` n’annonce plus un dépôt propre lorsque Git lui-même a échoué.

## Corrections mineures

- `-n` est désormais la forme courte de `--dry-run` dans toutes les commandes. L’ancien `-d` fonctionne toujours.
- `tildr edit` accepte les éditeurs avec des arguments, comme `code --wait`, et consulte `VISUAL` avant `EDITOR`.
- `tildr cat` fonctionne avec les fichiers binaires.
- `tildr backup` ajoute l’heure au nom du fichier : une deuxième sauvegarde le même jour ne remplace pas la première. Vous seul pouvez lire le fichier.
- `tildr init` conserve le dépôt que vous aviez déjà configuré.
- `tildr add --nolink` ignore désormais exactement le fichier choisi, et non d’autres fichiers du même nom.

## Avant la mise à jour

**Si vous utilisez `tildr secret`,** recréez l’archive après la mise à jour. Faites-le sur une machine qui possède encore les fichiers d’origine, et avant d’effacer ou de remplacer un ordinateur :

```sh
tildr secret encrypt
tildr sync
```

Lancez ensuite `tildr doctor`. La commande vous avertit si une ancienne version a laissé une archive non chiffrée dans le dépôt.

**Si vous utilisez Tildr dans des scripts,** n’oubliez pas que `tildr doctor` et `tildr status --json` peuvent maintenant renvoyer un code d’erreur : un script qui ignorait les problèmes peut donc s’arrêter.

## Obtenir Tildr 0.3.4

Sous Linux :

```sh
curl -fsSL https://orbitbits.com/tildr/linux.sh | sh
```

Sous macOS :

```sh
curl -fsSL https://orbitbits.com/tildr/macos.sh | sh
```

Si vous avez installé Tildr depuis les dépôts OrbitBits pour APT, RPM ou [pacman](/blog/orbitbits-packages-for-arch-linux/), la nouvelle version arrive avec les mises à jour habituelles du système.

Les binaires, les sommes de contrôle signées et la liste des changements se trouvent sur la [page des releases](https://github.com/orbitbits/tildr/releases/tag/v0.3.4).

[Installer Tildr](/tildr/#install){:.orbitbits-btn .orbitbits-btn--dark}
[Lire la documentation](/tildr/documentation/){:.orbitbits-btn .orbitbits-btn--dark-outline}
