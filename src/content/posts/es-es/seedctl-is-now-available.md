---
title: "¡SeedCTL ya está disponible!"
description: "Generador de monederos de criptomonedas multicadena (actualmente admite entropía basada en dados 🎲)."
author_description: "Fundador y CEO de OrbitBits, donde lidera la visión estratégica, la dirección técnica y el desarrollo de productos de la organización. Es el responsable de la concepción y creación de los primeros proyectos de la empresa, entre ellos Tildr, Smog, SeedCTL y ARGVUS. Es titulado en Análisis y Desarrollo de Sistemas y cuenta con más de 10 años de experiencia en desarrollo de software, centrado en la arquitectura, la ingeniería y la creación de soluciones tecnológicas."
source_hash: "e1b21d65ab8f"
---

Generar un monedero nunca debería parecer un botón mágico.

SeedCTL ya está disponible como una herramienta de línea de comandos especializada para generar monederos de criptomonedas multicadena con un flujo de trabajo que puedes inspeccionar, repetir y en el que puedes confiar de forma más deliberada. Está creado para quienes quieren controlar las partes importantes de la creación de un monedero: de dónde procede la entropía, cómo se genera o reutiliza un mnemónico, qué passphrase interviene, qué ruta de derivación se selecciona y qué red o rango de cuentas se está generando.

Las herramientas cripto actuales suelen ocultar esas decisiones tras pantallas amigables. Puede resultar cómodo, pero también hace que el trabajo operativo serio sea más difícil de verificar. SeedCTL adopta el enfoque contrario. Está diseñado para una ejecución clara y reproducible, especialmente en entornos sin conexión o air-gapped, donde la máquina que realiza el trabajo sensible no debería necesitar acceso a la red.

La primera versión se centra en una generación de monederos práctica e inspeccionable. SeedCTL admite actualmente entropía basada en dados, lo que permite construir un mnemónico a partir de un proceso aleatorio físico que puede realizarse y revisarse fuera de la propia herramienta. A partir de ahí, SeedCTL ayuda a derivar direcciones en las cadenas y estándares compatibles, y ofrece a desarrolladores, auditores, inversores a largo plazo y responsables de recuperación una forma más controlada de trabajar con el material de los monederos.

SeedCTL no pretende ser una aplicación de trading, un monedero de navegador ni un lugar para gestionar saldos. Es deliberadamente más limitado. Su cometido es ayudarte a crear y verificar los resultados de un monedero de un modo que encaje en procedimientos rigurosos: ceremonias de copia de seguridad, planificación de recuperación, derivación reproducible de direcciones, preparación de almacenamiento en frío y flujos de seguridad internos en los que todas las entradas deben conocerse.

Ese enfoque importa. Una frase semilla es una de las informaciones más sensibles que puede manejar una persona u organización. SeedCTL se basa en la idea de que las operaciones sensibles con monederos deben ser discretas, locales y comprensibles. No necesita transmitir datos, es apto para usarse sin conexión y evita convertir el material de claves en un efecto secundario oculto de una aplicación más grande.

Si tu proceso actual de generación de monederos te parece demasiado opaco, demasiado difícil de repetir o demasiado dependiente de una única herramienta gráfica, SeedCTL te ofrece un camino más limpio: entradas explícitas, resultados deterministas y un flujo en la CLI que puede formar parte de un estándar operativo real.

Úsalo con cuidado, verifica los resultados antes de enviar fondos a las direcciones y ejecuta los flujos sensibles únicamente en entornos sin conexión de confianza. Ese es exactamente el tipo de disciplina que SeedCTL se creó para respaldar.

[Instalar SeedCTL](/seedctl/#install){:.orbitbits-btn .orbitbits-btn--dark}
[Explorar SeedCTL](/seedctl/){:.orbitbits-btn .orbitbits-btn--dark-outline}
