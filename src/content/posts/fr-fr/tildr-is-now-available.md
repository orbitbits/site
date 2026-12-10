---
title: "Tildr est disponible !"
description: "Gérez et reproduisez votre répertoire HOME de façon déclarative."
author_description: "Fondateur et CEO d’OrbitBits, où il dirige la vision stratégique, l’orientation technique et le développement des produits de l’organisation. Il est à l’origine de la conception et de la création des premiers projets de l’entreprise, dont Tildr, Smog, SeedCTL et ARGVUS. Diplômé en analyse et développement de systèmes, il compte plus de 10 ans d’expérience en développement logiciel, avec une spécialisation en architecture, en ingénierie et dans la création de solutions technologiques."
source_hash: "b7f02f96bafd"
---

Votre répertoire personnel n’est pas qu’un simple dossier.

C’est votre shell, votre éditeur, vos alias, votre identité Git, vos habitudes de terminal, vos petits scripts, vos réglages propres à chaque machine et toutes les petites décisions qui font qu’un ordinateur vous ressemble.

Et si vous êtes déjà passé sur une nouvelle machine, avez réinstallé un système ou tenté de reproduire votre configuration après des mois de petites retouches, vous connaissez le problème : votre `$HOME` devient peu à peu un organisme vivant, difficile à expliquer, difficile à copier et facile à perdre.

**Tildr est désormais disponible pour rendre cet état intentionnel.**

Tildr est une CLI rapide, écrite en Rust, pour gérer votre répertoire personnel de façon déclarative. Elle vous aide à transformer les parties importantes de `$HOME` en une configuration adossée à un dépôt, que vous pouvez inspecter, versionner, synchroniser et réappliquer quand vous en avez besoin.

Pas un tas désordonné de fichiers copiés.
Pas un rituel privé à reconstituer de mémoire.

Un état reproductible de votre répertoire personnel.

## Pourquoi Tildr existe

Les dotfiles sont une infrastructure personnelle.

Ils déterminent la vitesse d’ouverture de votre terminal, le comportement de votre éditeur, la complétion de votre shell, la signature de vos commits Git, l’apparence de vos invites et la façon dont vos outils communiquent entre eux. Pourtant, la plupart d’entre nous gèrent encore cette infrastructure avec un mélange de copies manuelles, de scripts inachevés, de vieilles notes et de dossiers « je rangerai ça plus tard ».

Tildr part d’une autre idée :

**Votre répertoire personnel doit avoir une source de vérité.**

Avec Tildr, les fichiers que vous choisissez de gérer résident dans un dépôt à l’intérieur de votre répertoire personnel. Votre `$HOME` actif reçoit des liens symboliques qui pointent vers ce dépôt. Votre véritable configuration reste ainsi organisée, versionnable et portable, tandis que votre système continue de voir les fichiers exactement là où il les attend.

Vous conservez le modèle Unix natif.
Vous y gagnez un processus maîtrisé.

## Fait pour celles et ceux qui vivent dans le terminal

Tildr est conçu pour un usage quotidien, pas seulement pour la mise en place initiale.

C’est le genre d’outil à garder sous la main pendant que votre environnement évolue : ajoutez un fichier de configuration quand il devient important, vérifiez ce qui est géré, réparez des liens symboliques après des changements, synchronisez le dépôt et poursuivez votre route. Le but n’est pas de rendre votre flux de travail abstrait. C’est de le rendre prévisible.

Cela compte lorsque vous gérez des éléments comme :

- profils de shell et alias
- configuration de l’éditeur
- réglages du terminal et de l’invite
- configuration Git
- processus liés à SSH
- scripts et petits utilitaires
- schémas de configuration propres à chaque machine
- fichiers sensibles qui exigent plus de précautions

Tildr est particulièrement utile si vous utilisez plusieurs machines, réinstallez souvent, tenez à la reproductibilité ou souhaitez simplement que votre configuration cesse de dépendre de la mémoire et de la chance.

## Ce qui le rend utile

Tildr soigne les détails pratiques qui font d’un gestionnaire de dotfiles votre réflexe, et non une expérience de plus.

**Un état adossé à un dépôt**

Vos fichiers gérés vivent dans un vrai dépôt. Vous pouvez l’inspecter, y faire des commits, relire les changements, le pousser, le cloner, le sauvegarder et comprendre ce qui se passe.

**Une application par liens symboliques**

Tildr garde vos fichiers disponibles à leurs emplacements habituels dans `$HOME` grâce à des liens symboliques. Les outils n’ont rien de particulier à savoir. Votre shell, votre éditeur, votre terminal et Git continuent de fonctionner comme prévu.

**Une CLI native rapide**

Tildr est écrit en Rust, il se montre donc vif et direct. C’est un petit outil opérationnel que vous pouvez lancer souvent, sans cérémonie.

**Un processus compatible avec Git**

Votre configuration devient plus facile à versionner et à synchroniser. Au lieu de vous demander quelle machine détient la copie la plus récente de `.zshrc` ou de `nvim`, vous pouvez traiter votre environnement comme un projet.

**De la visibilité quand les choses dérivent**

Une configuration reproductible n’est utile que si vous voyez quand elle n’est plus propre. Tildr permet d’inspecter les fichiers gérés, les liens manquants, les liens cassés et les états qui demandent votre attention.

**Conçu pour Linux et macOS**

Si votre travail passe d’un environnement de type Unix à un autre, Tildr est taillé pour ce monde : `$HOME`, liens symboliques, Git, outils shell et habitudes centrées sur le terminal.

## Un meilleur réflexe pour les dotfiles

Le meilleur gestionnaire de dotfiles n’est pas celui qui offre le plus de magie.

C’est celui en qui vous avez assez confiance pour l’utiliser tous les jours.

Tildr est volontairement bâti autour d’un comportement explicite. Il ne vous demande pas d’abandonner votre répertoire personnel à un système opaque. Il vous donne un dépôt, un modèle clair et des commandes qui facilitent la maîtrise du cycle de vie de vos fichiers.

C’est donc un excellent choix si vous voulez :

- un moyen propre de rassembler votre configuration importante
- une configuration reproductible pour les machines neuves
- moins de copies manuelles entre systèmes
- un historique de votre environnement conservé par Git
- un processus qui reste proche du comportement Unix habituel
- l’assurance que vos dotfiles ne sont pas éparpillés partout

Une fois Tildr intégré à vos habitudes, préparer une nouvelle machine ressemble moins à de l’archéologie et davantage à l’application d’un état connu.

## Pour les réinstallations, les nouvelles machines et votre futur vous

Il existe une frustration bien particulière, qui ne surgit que lorsque vous préparez une machine et comprenez que votre « vraie » configuration n’a jamais été consignée.

L’alias manquant.
Le greffon d’éditeur oublié.
Le comportement de Git qui semble légèrement faux.
Le réglage du terminal que vous savez avoir modifié quelque part.
Le fichier de shell présent sur un portable mais pas sur l’autre.

Tildr est fait pour ce moment-là.

Il offre à votre futur vous un endroit où chercher et un processus à répéter. Votre environnement peut devenir quelque chose que vous emportez, au lieu de le reconstruire à l’instinct.

## Commencez par les fichiers qui comptent

Inutile de migrer tout votre répertoire personnel en un après-midi épique.

Commencez par les fichiers que vous touchez le plus. La configuration de votre shell. Celle de Git. Celle de votre éditeur. Les réglages de votre terminal. Tout ce qui rend une nouvelle machine immédiatement utilisable.

Laissez ensuite votre dépôt Tildr grandir au rythme de votre travail.

L’essentiel est d’avancer par petites étapes, délibérées et vérifiables.

## Tildr est disponible dès maintenant

Tildr fait désormais partie de la boîte à outils OrbitBits.

Si vos dotfiles sont encore dispersés entre plusieurs machines, copiés à la main ou prisonniers de vieux scripts d’installation, c’est le bon moment pour leur donner un vrai foyer.

Rendez votre `$HOME` déclaratif.
Rendez-le reproductible.
Faites-le vôtre, délibérément.

[Installer Tildr](/tildr/#install){:.orbitbits-btn .orbitbits-btn--dark}
[Découvrir Tildr](/tildr/){:.orbitbits-btn .orbitbits-btn--dark-outline}
