---
title: "SeedCTL 0.2.4 — signature à froid, prise en charge de macOS et licence GPLv3"
description: "SeedCTL 0.2.4 introduit la signature à froid hors ligne pour EVM et Bitcoin (PSBT), un installateur macOS et un passage à la licence GPLv3, élargissant son rôle d’outil de portefeuille sûr et air-gapped."
author_description: "Fondateur et CEO d’OrbitBits, où il dirige la vision stratégique, l’orientation technique et le développement des produits de l’organisation. Il est à l’origine de la conception et de la création des premiers projets de l’entreprise, dont Tildr, Smog, SeedCTL et ARGVUS. Diplômé en analyse et développement de systèmes, il compte plus de 10 ans d’expérience en développement logiciel, avec une spécialisation en architecture, en ingénierie et dans la création de solutions technologiques."
source_hash: "59753c6090f7"
---

SeedCTL 0.2.4 est disponible, avec plusieurs évolutions importantes qui étendent ses capacités au-delà de la génération de seeds : signature de transactions hors ligne, prise en charge de plateformes et alignement des licences.

## Signature à froid (signature de transactions hors ligne)

La fonctionnalité phare de cette version est la **signature à froid** : la possibilité de signer des transactions sur une machine air-gapped sans exposer la clé privée à un environnement connecté au réseau.

### EVM (Ethereum, BSC, Polygon, etc.)

SeedCTL permet désormais de signer des transactions brutes non signées, au format hexadécimal, pour toute chaîne compatible EVM, à l’aide de la crate `alloy`. Le déroulement est simple :

1. Obtenez l’hexadécimal de la transaction non signée depuis un portefeuille en lecture seule (watch-only), par exemple Rabby ou MetaMask.
2. SeedCTL dérive la clé privée à partir de la seed.
3. La clé privée signe l’hexadécimal avec l’identifiant de chaîne indiqué (par exemple `1` pour Ethereum, `56` pour BSC).
4. SeedCTL produit l’hexadécimal de la transaction signée, prêt à être diffusé.

Cela permet un processus de signature entièrement hors ligne : construisez et vérifiez la transaction sur une machine connectée, transférez l’hexadécimal non signé vers la machine air-gapped par USB, signez avec SeedCTL, puis rapportez l’hexadécimal signé pour le diffuser.

### Bitcoin (PSBT / BIP-174)

Pour Bitcoin, SeedCTL adopte le standard **PSBT (Partially Signed Bitcoin Transaction)** défini dans le [BIP-174](https://github.com/bitcoin/bips/blob/master/bip-0174.mediawiki). C’est le protocole qu’utilisent des portefeuilles matériels comme Ledger et Trezor, et il fonctionne parfaitement avec Electrum.

Le déroulement :

1. Le portefeuille en ligne (par exemple Electrum) crée un fichier `.psbt`.
2. Transférez le fichier vers la machine air-gapped.
3. SeedCTL lit la PSBT, appose la signature avec la clé privée dérivée et produit une PSBT entièrement signée.
4. Rapportez la PSBT signée dans le portefeuille en ligne pour la diffuser.

SeedCTL devient ainsi une alternative crédible aux portefeuilles matériels pour les processus de signature hors ligne.

## Installateur macOS

SeedCTL est désormais livré avec un script d’installation officiel pour macOS, en plus des options existantes pour Linux et Windows :

```shell
# Install
bash <(curl -fsSL https://orbitbits.com/seedctl/macos.sh)

# Uninstall
bash <(curl -fsSL https://orbitbits.com/seedctl/macos.sh) --uninstall
```

Cet ajout porte SeedCTL sur les trois grandes plateformes de bureau et le rend accessible à un plus large éventail d’opérateurs.

## Licence GPLv3

Le projet est passé sous licence **GPLv3**, ce qui renforce l’engagement de SeedCTL envers la liberté logicielle et garantit que toutes les modifications et versions distribuées restent open source.

## Autres améliorations

- **Renforcement de la signature hors ligne** — meilleure gestion du terminal et validation des signatures dans les processus de signature à froid.
- **Crédits du workspace** — la CLI affiche désormais les crédits du workspace dans l’aide, pour une meilleure attribution.
- **Builds de publication multiplateformes** — la CI produit maintenant simultanément les fichiers de version pour Linux, macOS et Windows.
- **Alignement des versions des dépendances** — les dépendances du workspace ont été synchronisées dans tout le projet pour des builds cohérents.
- **Identité visuelle actualisée** — le logotype du projet a été rafraîchi.

## Archive des versions

Téléchargez les derniers binaires et leurs sommes de contrôle depuis la [page officielle des versions](https://github.com/orbitbits/seedctl/releases).
