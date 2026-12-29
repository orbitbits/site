---
title: "Tildr 0.4.0: mira, entiende y deshaz los cambios"
description: "Tildr 0.4.0 trae ocho comandos nuevos. Compara archivos, deshaz operaciones, detén los secretos antes de Git y deja que cada máquina elija su perfil."
author_description: "Fundador y CEO de OrbitBits, donde lidera la visión estratégica, la dirección técnica y el desarrollo de productos de la organización. Es el responsable de la concepción y creación de los primeros proyectos de la empresa, entre ellos Tildr, Smog, SeedCTL y ARGVUS. Es titulado en Análisis y Desarrollo de Sistemas y cuenta con más de 10 años de experiencia en desarrollo de software, centrado en la arquitectura, la ingeniería y la creación de soluciones tecnológicas."
source_hash: "c7eed317e1d6"
---

Tildr 0.4.0 ya está disponible. La versión 0.3.4 hizo que tus archivos estuvieran más seguros. Esta te ayuda a entender qué ocurre con ellos y te ofrece una vuelta atrás cuando algo sale mal. Trae ocho comandos nuevos y mejora muchos de los que ya usas.

> **¿Usas Tildr en scripts?** Lee **Antes de actualizar**. `tildr add` ahora se detiene cuando un archivo parece un secreto.

## Mira qué cambió y por qué

- **`tildr diff`** compara tu directorio personal con el repositorio. Con dos opciones `--profile`, compara dos perfiles entre sí.
- **`tildr why`** explica un archivo: qué perfil está activo, qué copia se usa y cuáles quedan ocultas por ella.
- **`tildr log`** muestra el historial de un archivo por su ruta en tu directorio personal, incluso después de eliminarlo.

## Conserva un cambio o da marcha atrás

Algunos programas sustituyen el enlace por un archivo normal al guardar su configuración. Hasta ahora, la salida era sobrescribir ese archivo con la copia del repositorio. Ahora eliges tú:

```sh
tildr diff ~/.gitconfig
tildr adopt ~/.gitconfig
```

`tildr adopt` conserva la versión de tu directorio personal, la mueve al repositorio y vuelve a crear el enlace.

Si cambias de idea, **`tildr undo`** revierte la última operación que Tildr registró en un commit. Añade un commit nuevo en lugar de reescribir el historial, así que es seguro incluso después de sincronizar.

**`tildr prune`** completa el conjunto: elimina los enlaces a archivos que ya no están en el repositorio.

## Los secretos se detienen en la puerta

`tildr add` ahora busca claves privadas, tokens de acceso y archivos como `.env` y `.netrc` antes de mover nada. Puedes cancelar, cifrar el archivo o añadirlo tal como está. Para cifrarlo directamente, usa `--secret`:

```sh
tildr add --secret ~/.netrc
tildr secret status
```

**`tildr secret status`** te dice qué secretos cambiaron después del último cifrado, sin pedir la contraseña.

## Cada máquina encuentra su perfil

Describe tus máquinas una vez y Tildr selecciona el perfil adecuado en cada una por el nombre del host, el sistema operativo o una variable de entorno:

```sh
tildr profile match work --host 'work-*'
```

Un perfil elegido con `tildr profile set` sigue teniendo prioridad. Ejecuta `tildr profile set --auto` para volver a seguir las reglas.

## Ejecuta tus propios comandos

**`tildr hook`** ejecuta un comando después de que Tildr actualice tus enlaces o reciba cambios de otra máquina, por ejemplo para recargar un programa:

```sh
tildr hook add apply 'tmux source-file ~/.tmux.conf'
```

Los hooks viajan con tu repositorio, pero nunca se ejecutan en una máquina nueva hasta que los apruebas en ella con `tildr hook approve`.

## Más mejoras

- **`tildr config`** lee y cambia la configuración, y comprueba cada valor antes de guardarlo.
- **`tildr backup restore`** recupera una copia de seguridad y conserva una copia del repositorio actual.
- **`tildr doctor --fix`** repara los enlaces que faltan o están desactualizados.
- **`tildr suggest --add`** te deja elegir los archivos sugeridos en una lista y ahora conoce más programas.
- **`tildr git`** ejecuta cualquier comando de Git en tu repositorio.
- `list`, `stats`, `doctor`, `profile list` y `apply --check` aceptan `--json`.
- El autocompletado del shell ahora sugiere tus archivos, perfiles y grupos.

También revisamos y reorganizamos la [documentación](/tildr/documentation/).

## Antes de actualizar

- **Scripts y plugins de gestores de archivos:** sin un terminal, `tildr add` rechaza un archivo que parece un secreto y no cambia nada. Usa `--secret` para cifrarlo o `--allow-secrets` para añadirlo tal como está.
- **Autocompletado del shell:** genera de nuevo el script con `tildr completions` para obtener las nuevas sugerencias.
- **Reglas de perfil:** actualiza todas tus máquinas antes de usar `tildr profile match`. Las versiones anteriores pueden borrar las reglas al modificar tus perfiles.

## Consigue Tildr 0.4.0

En Linux:

```sh
curl -fsSL https://orbitbits.com/tildr/linux.sh | sh
```

En macOS:

```sh
curl -fsSL https://orbitbits.com/tildr/macos.sh | sh
```

Si instalaste Tildr desde los repositorios de OrbitBits para APT, RPM o [pacman](/blog/orbitbits-packages-for-arch-linux/), la nueva versión llega con las actualizaciones habituales del sistema.

Los binarios, los checksums firmados y la lista de cambios están en la [página de releases](https://github.com/orbitbits/tildr/releases/tag/v0.4.0).

[Instalar Tildr](/tildr/#install){:.orbitbits-btn .orbitbits-btn--dark}
[Leer la documentación](/tildr/documentation/){:.orbitbits-btn .orbitbits-btn--dark-outline}
