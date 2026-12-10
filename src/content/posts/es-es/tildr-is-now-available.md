---
title: "¡Tildr ya está disponible!"
description: "Gestiona y reproduce tu directorio HOME de forma declarativa."
author_description: "Fundador y CEO de OrbitBits, donde lidera la visión estratégica, la dirección técnica y el desarrollo de productos de la organización. Es el responsable de la concepción y creación de los primeros proyectos de la empresa, entre ellos Tildr, Smog, SeedCTL y ARGVUS. Es titulado en Análisis y Desarrollo de Sistemas y cuenta con más de 10 años de experiencia en desarrollo de software, centrado en la arquitectura, la ingeniería y la creación de soluciones tecnológicas."
source_hash: "b7f02f96bafd"
---

Tu directorio personal no es una simple carpeta.

Es tu shell, tu editor, tus alias, tu identidad de Git, tus hábitos en la terminal, tus pequeños scripts, tus ajustes específicos de cada máquina y todas las pequeñas decisiones que hacen que un ordenador se sienta tuyo.

Y si alguna vez te has cambiado a una máquina nueva, has reinstalado un sistema o has intentado reproducir tu configuración tras meses de pequeños cambios, ya conoces el problema: tu `$HOME` se convierte poco a poco en un ser vivo difícil de explicar, difícil de copiar y fácil de perder.

**Tildr ya está disponible para que ese estado sea intencionado.**

Tildr es una CLI rápida escrita en Rust para gestionar tu directorio personal de forma declarativa. Te ayuda a convertir las partes importantes de `$HOME` en una configuración respaldada por un repositorio, que puedes inspeccionar, versionar, sincronizar y volver a aplicar cuando lo necesites.

No como un montón desordenado de archivos copiados.
No como un ritual privado que tengas que recordar desde cero.

Como un estado del directorio personal reproducible.

## Por qué existe Tildr

Los dotfiles son infraestructura personal.

Deciden lo rápido que se abre tu terminal, cómo se comporta tu editor, cómo autocompleta comandos tu shell, cómo se firman tus commits de Git, qué aspecto tienen tus prompts y cómo se comunican tus herramientas entre sí. Pero la mayoría seguimos gestionando esa infraestructura con una mezcla de copias manuales, scripts a medio terminar, notas antiguas y carpetas de «ya lo ordenaré luego».

Tildr parte de una idea distinta:

**Tu directorio personal debería tener una fuente de verdad.**

Con Tildr, los archivos que decides gestionar viven en un repositorio dentro de tu directorio personal. Tu `$HOME` activo recibe enlaces simbólicos que apuntan a ese repositorio. Así, tu configuración real permanece organizada, versionable y portátil, mientras tu sistema sigue viendo los archivos exactamente donde espera encontrarlos.

Conservas el modelo nativo de Unix.
Ganas un flujo de trabajo controlado a su alrededor.

## Creado para quienes de verdad viven en la terminal

Tildr está diseñado para el uso diario, no solo para la configuración inicial.

Es el tipo de herramienta que puedes tener a mano mientras tu entorno evoluciona: añade un archivo de configuración cuando se vuelva importante, comprueba qué está gestionado, repara enlaces simbólicos tras los cambios, sincroniza el repositorio y sigue adelante. El objetivo no es que tu flujo de trabajo parezca abstracto. El objetivo es que sea predecible.

Eso importa cuando gestionas cosas como:

- perfiles de shell y alias
- configuración del editor
- ajustes de la terminal y del prompt
- configuración de Git
- flujos relacionados con SSH
- scripts y pequeñas utilidades
- patrones de configuración específicos de cada máquina
- archivos sensibles que requieren un trato más cuidadoso

Tildr es especialmente útil si usas más de una máquina, reinstalas a menudo, te importa la reproducibilidad o simplemente quieres que tu configuración deje de depender de la memoria y la suerte.

## Qué lo hace útil

Tildr se centra en los detalles prácticos que hacen que un gestor de dotfiles se convierta en tu opción habitual en lugar de en otro experimento.

**Estado respaldado por un repositorio**

Tus archivos gestionados viven en un repositorio de verdad. Puedes inspeccionarlo, hacer commits, revisar cambios, subirlo, clonarlo, hacer copias de seguridad y entender qué está ocurriendo.

**Aplicación basada en enlaces simbólicos**

Tildr mantiene tus archivos disponibles en sus rutas normales de `$HOME` mediante enlaces simbólicos. Las herramientas no necesitan saber nada especial. Tu shell, tu editor, tu terminal y Git siguen funcionando como esperas.

**CLI nativa y rápida**

Tildr está escrito en Rust, así que se siente ágil y directo. Está pensado para ser una pequeña herramienta operativa que puedes ejecutar a menudo sin ceremonias.

**Flujo de trabajo compatible con Git**

Tu configuración resulta más fácil de versionar y sincronizar. En lugar de preguntarte qué máquina tiene la copia más reciente de `.zshrc` o `nvim`, puedes tratar tu entorno como un proyecto.

**Visibilidad cuando las cosas divergen**

Una configuración reproducible solo es útil si puedes ver cuándo ha dejado de estar limpia. Tildr te permite inspeccionar los archivos gestionados, los enlaces que faltan, los enlaces rotos y el estado que requiere atención.

**Diseñado para Linux y macOS**

Si tu flujo de trabajo se mueve entre entornos tipo Unix, Tildr está hecho para ese mundo: `$HOME`, enlaces simbólicos, Git, herramientas de shell y hábitos centrados en la terminal.

## Una mejor opción predeterminada para tus dotfiles

El mejor gestor de dotfiles no es el que tiene más magia.

Es aquel en el que confías lo suficiente como para usarlo a diario.

Tildr está construido deliberadamente en torno a un comportamiento explícito. No te pide que entregues tu directorio personal a un sistema opaco. Te da un repositorio, un modelo claro y comandos que facilitan el control del ciclo de vida de tus archivos.

Eso lo convierte en una opción sólida si quieres:

- una forma limpia de reunir tu configuración importante
- una configuración reproducible para máquinas nuevas
- menos copias manuales entre sistemas
- un historial de tu entorno respaldado por Git
- un flujo de trabajo cercano al comportamiento normal de Unix
- la tranquilidad de que tus dotfiles no están desperdigados por todas partes

Una vez que Tildr forma parte de tu flujo de trabajo, configurar una máquina nueva deja de parecerse a la arqueología y pasa a ser la aplicación de un estado conocido.

## Para instalaciones limpias, máquinas nuevas y tu yo del futuro

Hay un tipo particular de frustración que solo aparece cuando estás configurando una máquina y te das cuenta de que tu configuración «de verdad» nunca llegó a quedar escrita.

El alias que falta.
El plugin del editor que olvidaste.
El comportamiento de Git que no acaba de ser el de siempre.
El ajuste de la terminal que sabes que cambiaste en algún sitio.
El archivo de shell que existe en un portátil pero no en el otro.

Tildr está creado para ese momento.

Le da a tu yo del futuro un lugar donde mirar y un flujo que repetir. Tu entorno puede convertirse en algo que llevas contigo en lugar de algo que reconstruyes por instinto.

## Empieza por los archivos que importan

No necesitas migrar todo tu directorio personal en una tarde épica.

Empieza por los archivos que más tocas. Tu configuración de shell. Tu configuración de Git. La configuración de tu editor. Los ajustes de tu terminal. Las cosas que hacen que una máquina nueva sea utilizable de inmediato.

Después, deja que tu repositorio de Tildr crezca a medida que crece tu flujo de trabajo.

De eso se trata: pasos pequeños, inspeccionables y deliberados.

## Tildr ya está disponible

Tildr ya está disponible como parte del conjunto de herramientas de OrbitBits.

Si tus dotfiles siguen repartidos entre máquinas, copiados a mano o atrapados en viejos scripts de instalación, es un buen momento para darles un hogar como es debido.

Haz declarativo tu `$HOME`.
Hazlo reproducible.
Hazlo tuyo, a propósito.

[Instalar Tildr](/tildr/#install){:.orbitbits-btn .orbitbits-btn--dark}
[Explorar Tildr](/tildr/){:.orbitbits-btn .orbitbits-btn--dark-outline}
