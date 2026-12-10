---
title: "Politique de sécurité"
description: "Pratiques de sécurité et consignes de signalement des vulnérabilités pour les projets d’OrbitBits."
intro: "Cette page décrit comment signaler les vulnérabilités de sécurité des projets et services d’OrbitBits."
source_hash: "5dd0ed53becc"
---

## Signaler une vulnérabilité

Si vous découvrez une vulnérabilité de sécurité dans un projet ou un service de {{ site_title }}, veuillez la signaler en privé à [{{ email }}](mailto:{{ email }}). N’ouvrez pas de ticket public et ne divulguez pas les détails avant qu’elle ait été examinée et traitée.

Indiquez, si possible :

- le projet, la version et l’environnement concernés ;
- une description du problème et de son impact ;
- les étapes permettant de le reproduire ;
- une proposition de correctif.

N’envoyez pas de données personnelles d’autrui, de clés privées ni d’autres secrets.

## À quoi vous attendre

Nous examinons les signalements légitimes, vous tenons informé et travaillons à un correctif. Il s’agit de projets bénévoles et indépendants : nous ne promettons pas de délais de réponse fixes et ne proposons pas de programme de bug bounty. Nous sommes heureux de créditer les auteurs de signalements qui souhaitent être nommés.

## Recherche de bonne foi

Ne testez que sur des systèmes et des données qui vous appartiennent ou que vous êtes autorisé à utiliser. Évitez de perturber les services ou d’accéder aux informations d’autrui.

## Champ d’application

La présente politique couvre les dépôts, sites web et dépôts de paquets officiels de {{ site_title }} et d’ARGVUS. Signalez les problèmes des dépendances tierces à leurs mainteneurs.

## Signatures des paquets

Les paquets de nos dépôts officiels sont signés avec la clé {{ site_title }}. Vérifiez que l’empreinte correspond avant de lui faire confiance :

```
DE28 149E 82A4 6E51 82C4  2E71 6FC4 9061 3020 3368
```

Les instructions de configuration sont disponibles sur [packages.orbitbits.com](https://packages.orbitbits.com/).
