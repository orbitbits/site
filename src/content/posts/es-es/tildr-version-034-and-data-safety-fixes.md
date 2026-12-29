---
title: "Tildr 0.3.4 protege mejor tus archivos y secretos"
description: "Tildr 0.3.4 corrige 29 problemas. Conserva los archivos que no gestiona, guarda el contenido real de tus secretos, sincroniza con seguridad y mantiene un perfil activo por máquina."
author_description: "Fundador y CEO de OrbitBits, donde lidera la visión estratégica, la dirección técnica y el desarrollo de productos de la organización. Es el responsable de la concepción y creación de los primeros proyectos de la empresa, entre ellos Tildr, Smog, SeedCTL y ARGVUS. Es titulado en Análisis y Desarrollo de Sistemas y cuenta con más de 10 años de experiencia en desarrollo de software, centrado en la arquitectura, la ingeniería y la creación de soluciones tecnológicas."
source_hash: "c83f7ad9eb72"
---

Tildr 0.3.4 ya está disponible. Esta versión trata de una sola cosa: tus archivos. Revisamos cada comando que mueve, reemplaza o elimina algo en tu directorio personal y corregimos 29 problemas en la forma en que Tildr maneja archivos, secretos y sincronización.

> **¿Guardas secretos en Tildr?** Lee **Antes de actualizar**. Los paquetes cifrados creados por la versión 0.3.3 o anterior pueden no incluir el contenido de tus archivos.

## Lo que Tildr no gestiona se queda donde está

Algunos comandos suponían que todo lo que encontraban en tu directorio personal pertenecía a Tildr. Ahora lo comprueban antes:

- **`tildr restore`** ya no reemplaza un archivo normal tuyo. Comprueba todos los archivos antes de mover el primero y no cambia nada si hay un conflicto.
- **`tildr unlink`**, **`tildr del`** y **`tildr group unlink`** solo eliminan enlaces simbólicos que apuntan a tu repositorio de Tildr. Los enlaces que creaste para otra cosa se conservan.
- **`tildr add`** rechaza el directorio personal completo, el propio repositorio y cualquier directorio que lo contenga. Con varios archivos, los valida todos antes de mover alguno.
- **`tildr apply --force`** y **`tildr restore --force`** envían a la papelera los archivos que reemplazan, en lugar de borrarlos.
- **`tildr profile del`** muestra las variantes que difieren de tus archivos compartidos, pide confirmación y las mueve a la papelera.

## Secretos que de verdad puedes restaurar

Esta es la corrección más importante de la versión. Cuando un secreto registrado también estaba gestionado por Tildr, el paquete cifrado podía guardar el enlace simbólico en lugar del archivo. En una máquina nueva, no había nada que restaurar.

- El paquete ahora guarda el **contenido** de cada archivo.
- Los datos van directamente a GPG. Tildr ya no escribe un archivo temporal sin cifrar dentro del repositorio.
- **`tildr secret decrypt`** muestra los archivos locales que son distintos y pregunta antes de reemplazarlos.
- **`tildr sync`** conserva el paquete existente cuando falta un secreto en la máquina, en lugar de cambiarlo por uno incompleto.
- **`tildr mv`** mantiene el registro y el paquete al día con la nueva ruta.

## Sincronización sin sorpresas

- Si hay un merge o rebase sin terminar, Tildr se detiene. Los marcadores de conflicto ya no acaban en un commit por accidente, y tu resolución manual no se deshace.
- La primera sincronización con un remoto vacío ahora funciona.
- Cuando hay un conflicto, Tildr deshace el merge que inició y te explica cómo resolverlo.

## Un perfil activo por máquina

El perfil activo se guardaba en un archivo versionado. Por eso, elegir `work` en el portátil también podía cambiar el equipo de escritorio después de sincronizar. Ahora la elección se queda en cada máquina, en `.tildr/local.json`, que Git ignora. Tu perfil actual sigue funcionando hasta que elijas otro.

## Los enlaces olvidados se detectan

Cuando un archivo se borraba en otra máquina, su enlace roto se quedaba atrás y ningún comando lo notaba. Tildr ahora registra los enlaces que crea: `tildr status` y `tildr doctor` informan de los rotos, y `tildr apply` los elimina.

## Resultados en los que puedes confiar

- `tildr doctor` devuelve un código de error cuando encuentra un problema y también comprueba tus secretos.
- `tildr status --json` siempre imprime JSON válido y devuelve un código de error cuando algo va mal.
- `tildr git status` ya no indica que el repositorio está limpio cuando el propio Git ha fallado.

## Correcciones menores

- `-n` ahora es la forma corta de `--dry-run` en todos los comandos. El antiguo `-d` sigue funcionando.
- `tildr edit` acepta editores con argumentos, como `code --wait`, y consulta `VISUAL` antes que `EDITOR`.
- `tildr cat` funciona con archivos binarios.
- `tildr backup` incluye la hora en el nombre del archivo, así que una segunda copia el mismo día no reemplaza la primera. Solo tú puedes leer el archivo.
- `tildr init` conserva el repositorio que ya tenías configurado.
- `tildr add --nolink` ahora ignora exactamente el archivo que elegiste, y no otros con el mismo nombre.

## Antes de actualizar

**Si usas `tildr secret`,** vuelve a crear el paquete después de actualizar. Hazlo en una máquina que todavía tenga los archivos originales y antes de borrar o reemplazar cualquier equipo:

```sh
tildr secret encrypt
tildr sync
```

Después, ejecuta `tildr doctor`. Te avisa si una versión anterior dejó un archivo sin cifrar en el repositorio.

**Si usas Tildr en scripts,** recuerda que `tildr doctor` y `tildr status --json` ahora pueden devolver un código de error, así que un script que ignoraba problemas puede detenerse.

## Consigue Tildr 0.3.4

En Linux:

```sh
curl -fsSL https://orbitbits.com/tildr/linux.sh | sh
```

En macOS:

```sh
curl -fsSL https://orbitbits.com/tildr/macos.sh | sh
```

Si instalaste Tildr desde los repositorios de OrbitBits para APT, RPM o [pacman](/blog/orbitbits-packages-for-arch-linux/), la nueva versión llega con las actualizaciones habituales del sistema.

Los binarios, los checksums firmados y la lista de cambios están en la [página de releases](https://github.com/orbitbits/tildr/releases/tag/v0.3.4).

[Instalar Tildr](/tildr/#install){:.orbitbits-btn .orbitbits-btn--dark}
[Leer la documentación](/tildr/documentation/){:.orbitbits-btn .orbitbits-btn--dark-outline}
