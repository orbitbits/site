---
title: "Smog est disponible !"
description: "Transformez des données en bruit illisible."
author_description: "Fondateur et CEO d’OrbitBits, où il dirige la vision stratégique, l’orientation technique et le développement des produits de l’organisation. Il est à l’origine de la conception et de la création des premiers projets de l’entreprise, dont Tildr, Smog, SeedCTL et ARGVUS. Diplômé en analyse et développement de systèmes, il compte plus de 10 ans d’expérience en développement logiciel, avec une spécialisation en architecture, en ingénierie et dans la création de solutions technologiques."
source_hash: "e654831d0108"
---

Supprimer un fichier, ce n’est pas le faire disparaître.

La plupart des systèmes savent très bien retirer des références. Un fichier s’efface du dossier, la corbeille paraît vide et l’interface vous annonce que le travail est fait. Mais sous ce geste familier, des traces récupérables peuvent subsister sur le disque, dans l’espace libre, dans d’anciens blocs ou sur des supports de stockage auxquels vous ne pensez plus.

**Smog est désormais disponible pour vous aider à traiter ce problème de front.**

Smog est une CLI rapide, écrite en Rust, pour la destruction maîtrisée de données. Elle est conçue pour les moments où une suppression ordinaire ne suffit pas et où vous voulez un moyen explicite, piloté par l’opérateur, de transformer des données sensibles en bruit illisible.

Elle ne prétend pas que supprimer, c’est protéger sa vie privée.
Elle traite la destruction comme une démarche intentionnelle.

## Pourquoi Smog existe

Les données sensibles ont tendance à survivre à leur utilité.

Exports temporaires. Fichiers de portefeuille. Notes privées. Anciens identifiants. Artefacts de compilation. Documents de clients. Journaux. Archives. Données de test. Des fichiers copiés sur une clé USB « juste une minute » et oubliés jusqu’au prochain ménage.

Le problème n’est pas seulement que ces fichiers existent. C’est que les supprimer à la légère peut donner une fausse impression de sécurité.

Smog s’adresse à celles et ceux qui veulent un outil plus tranchant pour ces moments-là : une CLI qui vise fichiers, dossiers, corbeille et périphériques de stockage avec un écrasement délibéré, au lieu de s’en remettre à la suppression par défaut.

Elle est faite pour les opérateurs qui préfèrent des actions explicites, une progression visible et des outils qui disent ce qu’ils font.

## Ce que Smog fait différemment

Smog n’est pas un bouton de corbeille plus joli.

C’est un utilitaire de destruction de données, conçu pour écraser l’information de sorte que ce qui reste ne soit plus exploitable en tant qu’information. Le résultat est un brouillard numérique : une surface où la structure d’origine est remplacée par du bruit.

Smog est donc utile lorsque vous devez nettoyer des données qui ne doivent pas pouvoir être récupérées par des moyens ordinaires.

Avec Smog, vous pouvez envisager la suppression comme une opération maîtrisée :

- choisir la cible
- choisir le niveau d’effort
- observer le processus
- éliminer délibérément les éléments sensibles

Cette différence compte. Elle transforme « je l’ai supprimé » en « je l’ai détruit délibérément ».

## Conçu pour les flux de travail soucieux de sécurité

Smog est particulièrement utile si vous travaillez au contact d’éléments sensibles : recherche en sécurité, opérations crypto, documents privés, fichiers d’infrastructure, artefacts de développement ou tout environnement où les anciennes données ne doivent pas traîner plus que nécessaire.

Il est conçu pour des scénarios concrets tels que :

- détruire des fichiers sensibles isolés
- assainir des arborescences entières
- vider la corbeille de façon plus délibérée
- réduire les traces d’éléments supprimés auparavant
- traiter des disques amovibles avant réutilisation ou mise au rebut
- bâtir des routines de nettoyage autour de cibles explicites

Il ne s’agit pas de dramatiser. Il s’agit de garder le contrôle.

Quand un fichier compte assez pour être protégé, sa suppression doit elle aussi être intentionnelle.

## Une CLI proche de l’opérateur

Smog privilégie le terminal, car un nettoyage sensible a souvent sa place dans des scripts, des listes de contrôle opérationnelles et des processus répétables.

Vous pouvez l’utiliser à la main quand vous devez détruire quelque chose immédiatement, ou l’intégrer à vos habitudes autour des exports, des dossiers temporaires, des supports amovibles et du ménage après des tâches sensibles.

Il offre un déroulement direct :

**Désignez les données. Lancez l’opération. Regardez-la s’achever. Passez à la suite.**

Smog convient ainsi à celles et ceux qui considèrent déjà la ligne de commande comme le lieu du travail sérieux.

## Pourquoi Rust compte ici

Smog est écrit en Rust parce que ce type d’outil doit être rapide, prévisible et natif.

La destruction de données ne devrait pas ressembler à un script fragile rapiécé à partir de vieux bouts de shell. Smog est distribué sous forme d’un binaire ciblé à la mission claire : prendre des cibles explicites et effectuer une destruction maîtrisée avec un retour visible.

Vous disposez ainsi d’un outil à garder pour un véritable usage opérationnel, et non d’une commande ponctuelle à redécouvrir chaque fois qu’un élément sensible doit être éliminé.

## Au-delà des fichiers

Smog est pensé pour différentes surfaces de nettoyage.

Les fichiers et les répertoires sont les cibles évidentes, mais les traces sensibles ne restent pas toujours sagement dans l’arborescence courante. Les supports amovibles peuvent exiger un traitement délibéré. Les corbeilles peuvent devenir un tas silencieux d’éléments « supprimés » sans jamais avoir été traités comme sensibles.

Smog ramène tous ces cas à un seul modèle mental :

**Si les données ne doivent plus être lisibles, réduisez-les en bruit.**

Cela ne dispense pas de discernement. Le matériel de stockage, le comportement des SSD, les particularités du système de fichiers, les sauvegardes, les instantanés et la synchronisation dans le cloud peuvent tous modifier le sens réel de « disparu ». Mais Smog offre un processus local de destruction plus solide que la suppression standard, et le garde explicite.

## Pour le ménage que vous ne devriez pas repousser

Toute personne technique possède un cimetière de vieux fichiers.

L’archive qui aurait dû être supprimée.
La clé copiée qui ne devait exister que temporairement.
Le dump de base de données issu d’un test.
Le document exporté pour un transfert rapide.
Le dossier que vous comptez toujours vérifier avant de le supprimer.

Smog est fait pour le moment où vous cessez de repousser ce ménage.

Il vous aide à éliminer les éléments sensibles avec le sérieux qu’ils méritent, sans transformer l’opération en cérémonie.

## Un meilleur réflexe pour les suppressions sensibles

Smog n’a pas vocation à remplacer chaque suppression ordinaire. Nul besoin d’un outil de destruction pour chaque fichier de cache ou téléchargement anodin.

Mais quand les données comptent, Smog est le meilleur réflexe.

Utilisez-le quand la question n’est pas « puis-je cacher ceci au gestionnaire de fichiers ? », mais « puis-je réduire le risque que cette information reste récupérable ? ».

Tout est dans ce changement de perspective.

## Smog est disponible dès maintenant

Smog fait désormais partie de la boîte à outils OrbitBits.

Si votre nettoyage d’éléments sensibles repose encore sur la suppression ordinaire, c’est le bon moment pour ajouter un outil plus robuste à votre processus.

Transformez des données en bruit illisible.
Rendez intentionnelle la suppression des éléments sensibles.
Laissez les anciennes traces disparaître dans le brouillard.


[Installer Smog](/smog/#install){:.orbitbits-btn .orbitbits-btn--dark}
[Découvrir Smog](/smog/){:.orbitbits-btn .orbitbits-btn--dark-outline}
