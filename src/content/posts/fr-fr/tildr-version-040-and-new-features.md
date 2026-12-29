---
title: "Tildr 0.4.0 : voir, comprendre et annuler vos changements"
description: "Tildr 0.4.0 apporte huit nouvelles commandes. Comparez vos fichiers, annulez des opérations, arrêtez les secrets avant Git et laissez chaque machine choisir son profil."
author_description: "Fondateur et CEO d’OrbitBits, où il dirige la vision stratégique, l’orientation technique et le développement des produits de l’organisation. Il est à l’origine de la conception et de la création des premiers projets de l’entreprise, dont Tildr, Smog, SeedCTL et ARGVUS. Diplômé en analyse et développement de systèmes, il compte plus de 10 ans d’expérience en développement logiciel, avec une spécialisation en architecture, en ingénierie et dans la création de solutions technologiques."
source_hash: "c7eed317e1d6"
---

Tildr 0.4.0 est disponible. La version 0.3.4 a rendu vos fichiers plus sûrs. Celle-ci vous aide à comprendre ce qui leur arrive et vous permet de revenir en arrière en cas de problème. Elle apporte huit nouvelles commandes et améliore beaucoup de celles que vous utilisez déjà.

> **Vous utilisez Tildr dans des scripts ?** Lisez **Avant la mise à jour**. `tildr add` s’arrête désormais lorsqu’un fichier ressemble à un secret.

## Voir ce qui a changé, et pourquoi

- **`tildr diff`** compare votre répertoire personnel au dépôt. Avec deux options `--profile`, la commande compare deux profils entre eux.
- **`tildr why`** explique un fichier : quel profil est actif, quelle copie est utilisée et lesquelles sont masquées par celle-ci.
- **`tildr log`** affiche l’historique d’un fichier d’après son chemin dans votre répertoire personnel, même après sa suppression.

## Garder un changement ou revenir en arrière

Certains programmes remplacent le lien par un fichier ordinaire lorsqu’ils enregistrent leurs réglages. Jusqu’ici, la solution était d’écraser ce fichier avec la copie du dépôt. Désormais, vous choisissez :

```sh
tildr diff ~/.gitconfig
tildr adopt ~/.gitconfig
```

`tildr adopt` conserve la version de votre répertoire personnel, la déplace dans le dépôt et recrée le lien.

Si vous changez d’avis, **`tildr undo`** annule la dernière opération que Tildr a enregistrée dans un commit. La commande ajoute un nouveau commit au lieu de réécrire l’historique : elle est donc sûre même après une synchronisation.

**`tildr prune`** complète l’ensemble : elle supprime les liens vers des fichiers qui ne sont plus dans le dépôt.

## Les secrets sont arrêtés à l’entrée

`tildr add` recherche désormais les clés privées, les jetons d’accès et les fichiers comme `.env` et `.netrc` avant de déplacer quoi que ce soit. Vous pouvez annuler, chiffrer le fichier ou l’ajouter tel quel. Pour le chiffrer directement, utilisez `--secret` :

```sh
tildr add --secret ~/.netrc
tildr secret status
```

**`tildr secret status`** indique quels secrets ont changé depuis leur dernier chiffrement, sans demander de phrase secrète.

## Chaque machine trouve son profil

Décrivez vos machines une seule fois, et Tildr sélectionne le bon profil sur chacune d’elles selon le nom d’hôte, le système d’exploitation ou une variable d’environnement :

```sh
tildr profile match work --host 'work-*'
```

Un profil choisi avec `tildr profile set` reste prioritaire. Exécutez `tildr profile set --auto` pour suivre de nouveau les règles.

## Exécuter vos propres commandes

**`tildr hook`** exécute une commande après que Tildr a mis à jour vos liens ou reçu des changements d’une autre machine, par exemple pour recharger un programme :

```sh
tildr hook add apply 'tmux source-file ~/.tmux.conf'
```

Les hooks accompagnent votre dépôt, mais ils ne s’exécutent jamais sur une nouvelle machine tant que vous ne les y avez pas approuvés avec `tildr hook approve`.

## Autres améliorations

- **`tildr config`** lit et modifie les réglages, et vérifie chaque valeur avant de l’enregistrer.
- **`tildr backup restore`** rétablit une sauvegarde et conserve une copie du dépôt actuel.
- **`tildr doctor --fix`** répare les liens manquants ou obsolètes.
- **`tildr suggest --add`** vous laisse choisir les fichiers suggérés dans une liste et connaît désormais plus de programmes.
- **`tildr git`** exécute n’importe quelle commande Git dans votre dépôt.
- `list`, `stats`, `doctor`, `profile list` et `apply --check` acceptent `--json`.
- La complétion du shell suggère désormais vos fichiers, profils et groupes.

Nous avons aussi revu et réorganisé la [documentation](/tildr/documentation/).

## Avant la mise à jour

- **Scripts et extensions de gestionnaires de fichiers :** sans terminal, `tildr add` refuse un fichier qui ressemble à un secret et ne change rien. Utilisez `--secret` pour le chiffrer ou `--allow-secrets` pour l’ajouter tel quel.
- **Complétion du shell :** générez de nouveau le script avec `tildr completions` pour obtenir les nouvelles suggestions.
- **Règles de profil :** mettez à jour toutes vos machines avant d’utiliser `tildr profile match`. Les versions plus anciennes peuvent effacer les règles lorsqu’elles modifient vos profils.

## Obtenir Tildr 0.4.0

Sous Linux :

```sh
curl -fsSL https://orbitbits.com/tildr/linux.sh | sh
```

Sous macOS :

```sh
curl -fsSL https://orbitbits.com/tildr/macos.sh | sh
```

Si vous avez installé Tildr depuis les dépôts OrbitBits pour APT, RPM ou [pacman](/blog/orbitbits-packages-for-arch-linux/), la nouvelle version arrive avec les mises à jour habituelles du système.

Les binaires, les sommes de contrôle signées et la liste des changements se trouvent sur la [page des releases](https://github.com/orbitbits/tildr/releases/tag/v0.4.0).

[Installer Tildr](/tildr/#install){:.orbitbits-btn .orbitbits-btn--dark}
[Lire la documentation](/tildr/documentation/){:.orbitbits-btn .orbitbits-btn--dark-outline}
