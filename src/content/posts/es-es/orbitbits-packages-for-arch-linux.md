---
title: "Los paquetes de OrbitBits ya están disponibles para Arch Linux"
description: "OrbitBits tiene ahora un repositorio pacman firmado. Instala Smog y Tildr en Arch Linux con pacman y recibe las nuevas versiones con las actualizaciones habituales del sistema."
author_description: "Fundador y CEO de OrbitBits, donde lidera la visión estratégica, la dirección técnica y el desarrollo de productos de la organización. Es el responsable de la concepción y creación de los primeros proyectos de la empresa, entre ellos Tildr, Smog, SeedCTL y ARGVUS. Es titulado en Análisis y Desarrollo de Sistemas y cuenta con más de 10 años de experiencia en desarrollo de software, centrado en la arquitectura, la ingeniería y la creación de soluciones tecnológicas."
source_hash: "31094939b9b8"
---

OrbitBits tiene ahora un repositorio de paquetes oficial para Arch Linux. **Smog** y **Tildr** son sus dos primeros productos: instálalos con `pacman` y recibe las nuevas versiones con las actualizaciones habituales del sistema.

El repositorio se suma a los que ya mantenemos para APT y RPM, todos servidos desde [packages.orbitbits.com](https://packages.orbitbits.com) y firmados con la misma clave de OrbitBits.

## Paquetes disponibles

| Paquete | Versión | Descripción |
|---|---|---|
| `smog` | 0.4.0 | Sobrescribe archivos, carpetas, espacio libre y dispositivos de bloques |
| `tildr` | 0.3.3 | Gestiona y reproduce tu directorio HOME con enlaces simbólicos y Git |

Ambos paquetes están compilados para `x86_64`.

## Configura el repositorio

Solo tienes que hacerlo una vez.

**1. Descarga la clave de OrbitBits y comprueba su huella digital:**

```sh
curl -fsSL https://packages.orbitbits.com/keys/orbitbits.gpg -o /tmp/orbitbits.gpg
gpg --show-keys --with-fingerprint /tmp/orbitbits.gpg
```

Continúa solo si la huella digital es exactamente esta:

```text
DE28 149E 82A4 6E51 82C4  2E71 6FC4 9061 3020 3368
```

**2. Añade la clave a pacman y fírmala localmente:**

```sh
sudo pacman-key --add /tmp/orbitbits.gpg
sudo pacman-key --lsign-key DE28149E82A46E5182C42E716FC4906130203368
```

**3. Añade el repositorio a `/etc/pacman.conf`:**

```sh
curl -fsSL https://packages.orbitbits.com/arch/orbitbits.conf | sudo tee -a /etc/pacman.conf
```

**4. Actualiza el sistema e instala lo que necesites:**

```sh
sudo pacman -Syu
sudo pacman -S smog tildr
```

A partir de ese momento, `sudo pacman -Syu` actualiza los paquetes de OrbitBits junto con el resto del sistema.

## El mismo binario, firmado

Cada paquete contiene el mismo binario que publicamos en la versión de GitHub correspondiente. Nada se vuelve a compilar y nada se descarga durante la instalación.

Los paquetes y la base de datos del repositorio están firmados, y la configuración anterior usa `SigLevel = Required`. pacman rechaza un paquete sin una firma válida de una clave en la que confías.

## ¿Repositorio o AUR?

Los paquetes `smog-bin` y `tildr-bin` de AUR siguen disponibles, y ambas opciones instalan el mismo programa. Elige la que mejor encaje con tu rutina:

- **Repositorio de OrbitBits:** se instala y se actualiza solo con `pacman`, y no se construye nada en tu equipo.
- **AUR:** te conviene si ya usas un asistente de AUR y prefieres revisar cada `PKGBUILD`.

Solo puede estar instalado uno de los dos a la vez. Para pasar de AUR al repositorio, configúralo como se muestra arriba e instala el nuevo paquete. pacman te pregunta si debe eliminar el anterior:

```sh
sudo pacman -S smog
sudo pacman -S tildr
```

La configuración y los archivos de Tildr se quedan donde están.

## Próximos pasos

El paquete para Arch Linux forma parte ahora del proceso de publicación de ambos productos. Las nuevas versiones de Smog y Tildr llegarán a APT, RPM y pacman desde la misma publicación.

Si algo no funciona como esperas, abre una incidencia en el repositorio de [Smog](https://github.com/orbitbits/smog/issues) o de [Tildr](https://github.com/orbitbits/tildr/issues).

[Descubrir Smog](/smog/){:.orbitbits-btn .orbitbits-btn--dark}
[Descubrir Tildr](/tildr/){:.orbitbits-btn .orbitbits-btn--dark-outline}
