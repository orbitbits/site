---
title: "Smog 0.4.0: código abierto, borrados más seguros y ventana integrada"
description: "Smog 0.4.0 es software libre bajo la GPL-3.0. Rechaza objetivos peligrosos, informa de cada fallo, muestra una vista previa, verifica su trabajo y borra discos enteros con comprobaciones estrictas."
author_description: "Fundador y CEO de OrbitBits, donde lidera la visión estratégica, la dirección técnica y el desarrollo de productos de la organización. Es el responsable de la concepción y creación de los primeros proyectos de la empresa, entre ellos Tildr, Smog, SeedCTL y ARGVUS. Es titulado en Análisis y Desarrollo de Sistemas y cuenta con más de 10 años de experiencia en desarrollo de software, centrado en la arquitectura, la ingeniería y la creación de soluciones tecnológicas."
source_hash: "f1766e8903c4"
---

Smog 0.4.0 ya está disponible. Es la mayor actualización desde el primer lanzamiento: el código fuente es público, la herramienta es más estricta con lo que acepta como objetivo y te dice exactamente qué hizo y qué no pudo hacer.

## Smog ahora es de código abierto

Smog ahora es software libre bajo la **GPL-3.0**. Puedes leer, compilar, modificar y compartir el código, que está en el [repositorio público](https://github.com/orbitbits/smog).

Una herramienta que destruye datos exige mucha confianza. Con el código abierto, puedes comprobar cómo elige los objetivos, qué escribe y cuándo se niega a continuar. El nombre y el logotipo de Smog siguen reservados según la [Política de marcas](https://github.com/orbitbits/smog/blob/main/TRADEMARK_POLICY.md).

## Objetivos más seguros

Una ruta mal escrita no debería costarte un sistema. Antes de escribir nada, Smog aplica ahora reglas más estrictas:

- **Los enlaces simbólicos nunca se siguen.** Se elimina el enlace y el archivo al que apunta queda intacto.
- **Las rutas críticas se rechazan:** `/`, tu directorio personal y todos los directorios superiores.
- **Los puntos de montaje anidados se omiten** cuando el objetivo es una carpeta.
- **Los dispositivos en uso se rechazan,** incluidos los que están por debajo de capas LUKS, LVM y RAID.
- **Root solo se acepta para dispositivos de bloques.** Los archivos y las carpetas se tratan con tu usuario normal.

## Compruébalo antes de ejecutarlo

La nueva opción `--dry-run` muestra lo que se destruiría y no cambia nada:

```text
$ smog reports --dry-run
  smog — Secure Data Erasure
  Scanning file(s)...
  reports/notes.txt  2 B
  reports/clients.csv  8.91 KiB
  reports/q3-draft.pdf  47.08 KiB
  ✓ Dry run: 3 file(s) (55.99 KiB), 0 other entries and 1 directories. Nothing was changed.
```

## Nuevas opciones

| Opción | Qué hace |
|---|---|
| `--dry-run` | Muestra lo que se haría sin cambiar nada |
| `--verify` | Vuelve a leer la última pasada y la compara antes de eliminar el archivo |
| `--keep` | Sobrescribe el contenido pero conserva el archivo, con el mismo tamaño |
| `--force` | También destruye los archivos de solo lectura que te pertenecen |
| `--free-space <DIR>` | Sobrescribe el espacio libre del sistema de archivos que contiene `DIR` |
| `--json` | Escribe un informe JSON en la salida estándar, para scripts |
| `--completions <SHELL>` | Muestra un script de autocompletado para tu shell |

Por ejemplo, cinco pasadas con la última verificada:

```sh
smog secret.txt -n 5 --verify
```

## El borrado de discos enteros deja la fase experimental

Borrar un dispositivo de bloques es ahora una función estable, construida en torno a una idea: debes tener la certeza de qué disco estás a punto de borrar.

- Smog muestra el modelo, el tamaño y las particiones del dispositivo y después te pide que escribas una frase de confirmación.
- Se rechazan los dispositivos de solo lectura, los vacíos y los que están en uso.
- En el modo discard, Smog lee después muestras del dispositivo. Si los datos antiguos aún se pueden leer, el borrado falla en lugar de indicar que se ha completado.

> **Advertencia:** borrar un disco es irreversible. Ejecuta primero `smog /dev/sdX --dry-run` y comprueba el dispositivo que muestra.

## Una ventana integrada

Smog sigue siendo una herramienta de línea de comandos y ahora tiene una ventana opcional para la confirmación, el progreso y los resultados:

```sh
SMOG_USE_GUI=1 smog ~/my_folder
```

La ventana forma parte de Smog y sustituye a los diálogos de Zenity. El trabajo empieza solo después de que se abra la ventana, así que la falta de un entorno gráfico nunca destruye nada. Cerrar la ventana detiene la operación, y el informe lo indica.

## Resultados en los que puedes confiar

Ahora se informa de cada fallo, y el código de salida refleja lo que ocurrió:

- `0`: todo se completó;
- `1`: algo falló, se omitió o se canceló;
- `2`: uso no válido.

Junto con `--json`, esto hace que Smog sea fiable en scripts y limpiezas programadas.

## Más rápido, en más equipos

Esta versión cambia el nombre de cada archivo una sola vez, sincroniza con el disco con menos frecuencia y genera los datos aleatorios en espacio de usuario. El binario tampoco requiere ya un procesador con AVX2, por lo que funciona en equipos x86_64 más antiguos.

## Antes de actualizar

Si usas Smog en scripts, revisa estos cambios:

- `-n` es ahora el número **exacto** de pasadas. El valor predeterminado es 3 para archivos y 1 para dispositivos y espacio libre.
- `SMOG_USE_ZENITY` se ha sustituido por `SMOG_USE_GUI`.
- `*` ya no incluye los archivos ocultos.
- Los fallos devuelven un código de salida distinto de cero, así que un script que los ignoraba ahora puede detenerse.

## Conoce los límites

Ningún software puede prometer que todas las copias de tus datos han desaparecido. Los SSD conservan bloques de reserva a los que la sobrescritura no llega, y sistemas de archivos como btrfs y zfs escriben los datos nuevos en otros bloques, por lo que pueden quedar contenido antiguo e instantáneas. Smog te avisa cuando un archivo está en uno de ellos. La [documentación](/smog/documentation/) explica cada caso.

Para el almacenamiento con datos sensibles, combina Smog con el cifrado de disco completo.

## Consigue Smog 0.4.0

En cualquier distribución de Linux, en `x86_64`:

```sh
curl -fsSL https://orbitbits.com/smog/linux.sh | sh
```

Smog también está disponible como paquete para Debian, Ubuntu, Fedora y Arch Linux. En Arch Linux ahora puedes elegir entre AUR y el [nuevo repositorio de OrbitBits para pacman](/blog/orbitbits-packages-for-arch-linux/).

Los binarios, las sumas de verificación firmadas y la lista completa de cambios están en la [página de versiones](https://github.com/orbitbits/smog/releases/tag/v0.4.0).

[Instalar Smog](/smog/#install){:.orbitbits-btn .orbitbits-btn--dark}
[Leer la documentación](/smog/documentation/){:.orbitbits-btn .orbitbits-btn--dark-outline}
