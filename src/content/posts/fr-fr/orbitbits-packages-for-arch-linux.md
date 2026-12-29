---
title: "Les paquets OrbitBits sont disponibles pour Arch Linux"
description: "OrbitBits dispose désormais d’un dépôt pacman signé. Installez Smog et Tildr sur Arch Linux avec pacman et recevez les nouvelles versions avec les mises à jour habituelles du système."
author_description: "Fondateur et CEO d’OrbitBits, où il dirige la vision stratégique, l’orientation technique et le développement des produits de l’organisation. Il est à l’origine de la conception et de la création des premiers projets de l’entreprise, dont Tildr, Smog, SeedCTL et ARGVUS. Diplômé en analyse et développement de systèmes, il compte plus de 10 ans d’expérience en développement logiciel, avec une spécialisation en architecture, en ingénierie et dans la création de solutions technologiques."
source_hash: "31094939b9b8"
---

OrbitBits dispose désormais d’un dépôt de paquets officiel pour Arch Linux. **Smog** et **Tildr** en sont les deux premiers produits : installez-les avec `pacman` et recevez les nouvelles versions avec les mises à jour habituelles du système.

Ce dépôt rejoint ceux que nous maintenons déjà pour APT et RPM, tous servis depuis [packages.orbitbits.com](https://packages.orbitbits.com) et signés avec la même clé OrbitBits.

## Paquets disponibles

| Paquet | Version | Description |
|---|---|---|
| `smog` | 0.4.0 | Écrase les fichiers, les dossiers, l’espace libre et les périphériques blocs |
| `tildr` | 0.3.3 | Gère et reproduit votre répertoire HOME avec des liens symboliques et Git |

Les deux paquets sont compilés pour `x86_64`.

## Configurer le dépôt

Vous n’avez à le faire qu’une seule fois.

**1. Téléchargez la clé OrbitBits et vérifiez son empreinte :**

```sh
curl -fsSL https://packages.orbitbits.com/keys/orbitbits.gpg -o /tmp/orbitbits.gpg
gpg --show-keys --with-fingerprint /tmp/orbitbits.gpg
```

Ne continuez que si l’empreinte est exactement celle-ci :

```text
DE28 149E 82A4 6E51 82C4  2E71 6FC4 9061 3020 3368
```

**2. Ajoutez la clé à pacman et signez-la localement :**

```sh
sudo pacman-key --add /tmp/orbitbits.gpg
sudo pacman-key --lsign-key DE28149E82A46E5182C42E716FC4906130203368
```

**3. Ajoutez le dépôt à `/etc/pacman.conf` :**

```sh
curl -fsSL https://packages.orbitbits.com/arch/orbitbits.conf | sudo tee -a /etc/pacman.conf
```

**4. Mettez le système à jour et installez ce dont vous avez besoin :**

```sh
sudo pacman -Syu
sudo pacman -S smog tildr
```

Ensuite, `sudo pacman -Syu` met à jour les paquets OrbitBits avec le reste du système.

## Le même binaire, signé

Chaque paquet contient le même binaire que celui publié dans la version GitHub correspondante. Rien n’est recompilé et rien n’est téléchargé pendant l’installation.

Les paquets et la base de données du dépôt sont signés, et la configuration ci-dessus utilise `SigLevel = Required`. pacman refuse tout paquet dépourvu d’une signature valide provenant d’une clé à laquelle vous faites confiance.

## Dépôt ou AUR ?

Les paquets AUR `smog-bin` et `tildr-bin` restent disponibles, et les deux options installent le même programme. Choisissez celle qui convient à vos habitudes :

- **Dépôt OrbitBits :** installation et mises à jour avec `pacman` seul, sans rien construire sur votre machine.
- **AUR :** adapté si vous utilisez déjà un assistant AUR et préférez relire chaque `PKGBUILD`.

Un seul des deux peut être installé à la fois. Pour passer de l’AUR au dépôt, configurez-le comme indiqué ci-dessus et installez le nouveau paquet. pacman demande s’il doit supprimer l’ancien :

```sh
sudo pacman -S smog
sudo pacman -S tildr
```

La configuration et les fichiers de Tildr restent à leur place.

## La suite

Le paquet Arch Linux fait désormais partie du processus de publication des deux produits. Les nouvelles versions de Smog et de Tildr arriveront dans APT, RPM et pacman à partir de la même publication.

Si quelque chose ne fonctionne pas comme prévu, ouvrez un ticket dans le dépôt de [Smog](https://github.com/orbitbits/smog/issues) ou de [Tildr](https://github.com/orbitbits/tildr/issues).

[Découvrir Smog](/smog/){:.orbitbits-btn .orbitbits-btn--dark}
[Découvrir Tildr](/tildr/){:.orbitbits-btn .orbitbits-btn--dark-outline}
