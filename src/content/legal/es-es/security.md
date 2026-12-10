---
title: "Política de seguridad"
description: "Prácticas de seguridad y directrices para comunicar vulnerabilidades en los proyectos de OrbitBits."
intro: "Esta página describe cómo deben comunicarse las vulnerabilidades de seguridad de los proyectos y servicios de OrbitBits."
source_hash: "5dd0ed53becc"
---

## Cómo comunicar una vulnerabilidad

Si encuentras una vulnerabilidad de seguridad en un proyecto o servicio de {{ site_title }}, comunícala de forma privada a [{{ email }}](mailto:{{ email }}). No abras una incidencia pública ni divulgues los detalles antes de que se haya revisado y resuelto.

Incluye, cuando sea posible:

- el proyecto, la versión y el entorno afectados;
- una descripción del problema y de su impacto;
- los pasos para reproducirlo;
- una propuesta de solución.

No envíes datos personales de otras personas, claves privadas ni otros secretos.

## Qué puedes esperar

Revisamos las comunicaciones legítimas, te mantenemos informado y trabajamos en una solución. Se trata de proyectos voluntarios e independientes, así que no prometemos plazos de respuesta fijos ni ofrecemos un programa de recompensas por errores. Con mucho gusto reconoceremos a quienes comuniquen un problema y deseen que se les nombre.

## Investigación de buena fe

Haz pruebas únicamente en sistemas y datos que sean tuyos o para los que tengas autorización. Evita interrumpir los servicios o acceder a información de otras personas.

## Alcance

Esta política cubre los repositorios, sitios web y repositorios de paquetes oficiales de {{ site_title }} y ARGVUS. Comunica los problemas de las dependencias de terceros a sus responsables.

## Firmas de los paquetes

Los paquetes de nuestros repositorios oficiales están firmados con la clave de {{ site_title }}. Comprueba que la huella digital coincide antes de confiar en ella:

```
DE28 149E 82A4 6E51 82C4  2E71 6FC4 9061 3020 3368
```

Las instrucciones de configuración están en [packages.orbitbits.com](https://packages.orbitbits.com/).
