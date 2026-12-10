---
title: "SeedCTL 0.2.4: firma en frío, compatibilidad con macOS y licencia GPLv3"
description: "SeedCTL 0.2.4 incorpora la firma en frío sin conexión para EVM y Bitcoin (PSBT), un instalador para macOS y el cambio de licencia a GPLv3, lo que amplía su papel como herramienta de monederos segura y air-gapped."
author_description: "Fundador y CEO de OrbitBits, donde lidera la visión estratégica, la dirección técnica y el desarrollo de productos de la organización. Es el responsable de la concepción y creación de los primeros proyectos de la empresa, entre ellos Tildr, Smog, SeedCTL y ARGVUS. Es titulado en Análisis y Desarrollo de Sistemas y cuenta con más de 10 años de experiencia en desarrollo de software, centrado en la arquitectura, la ingeniería y la creación de soluciones tecnológicas."
source_hash: "59753c6090f7"
---

SeedCTL 0.2.4 ya está disponible, con varias novedades importantes que amplían sus capacidades más allá de la generación de semillas: firma de transacciones sin conexión, compatibilidad con plataformas y adecuación de la licencia.

## Firma en frío (firma de transacciones sin conexión)

La función estrella de esta versión es la **firma en frío**: la posibilidad de firmar transacciones en una máquina air-gapped sin exponer la clave privada a un entorno conectado a la red.

### EVM (Ethereum, BSC, Polygon, etc.)

SeedCTL permite ahora firmar el hexadecimal de transacciones sin firmar de cualquier cadena compatible con EVM mediante el crate `alloy`. El flujo es sencillo:

1. Obtén el hexadecimal de la transacción sin firmar desde un monedero de solo lectura (p. ej., Rabby, MetaMask).
2. SeedCTL deriva la clave privada a partir de la semilla.
3. La clave privada firma el hexadecimal usando el ID de cadena indicado (p. ej., `1` para Ethereum, `56` para BSC).
4. SeedCTL genera el hexadecimal de la transacción firmada, listo para difundirse.

Esto permite un flujo de firma totalmente sin conexión: crea y revisa la transacción en una máquina conectada, transfiere por USB el hexadecimal sin firmar a la máquina air-gapped, fírmalo con SeedCTL y lleva de vuelta el hexadecimal firmado para difundirlo.

### Bitcoin (PSBT / BIP-174)

Para Bitcoin, SeedCTL adopta el estándar **PSBT (Partially Signed Bitcoin Transaction)** definido en [BIP-174](https://github.com/bitcoin/bips/blob/master/bip-0174.mediawiki). Es el mismo protocolo que usan monederos hardware como Ledger y Trezor, y funciona perfectamente con Electrum.

El flujo:

1. El monedero en línea (p. ej., Electrum) crea un archivo `.psbt`.
2. Transfiere el archivo a la máquina air-gapped.
3. SeedCTL lee el PSBT, aplica la firma con la clave privada derivada y genera un PSBT completamente firmado.
4. Lleva el PSBT firmado de vuelta al monedero en línea para difundirlo.

Esto convierte a SeedCTL en una alternativa viable a los monederos hardware para los flujos de firma sin conexión.

## Instalador para macOS

SeedCTL incluye ahora un script oficial de instalación para macOS, que se suma a las opciones ya existentes para Linux y Windows:

```shell
# Install
bash <(curl -fsSL https://orbitbits.com/seedctl/macos.sh)

# Uninstall
bash <(curl -fsSL https://orbitbits.com/seedctl/macos.sh) --uninstall
```

Con esta incorporación, SeedCTL llega a las tres principales plataformas de escritorio y resulta accesible para más operadores.

## Licencia GPLv3

El proyecto ha cambiado su licencia a **GPLv3**, lo que refuerza el compromiso de SeedCTL con la libertad del software y garantiza que todas las modificaciones y versiones distribuidas sigan siendo de código abierto.

## Otras mejoras

- **Refuerzo de la firma sin conexión**: se han mejorado la gestión de la terminal y la validación de firmas en los flujos de firma en frío.
- **Créditos del workspace**: la CLI muestra ahora los créditos del workspace en la ayuda para una mejor atribución.
- **Compilaciones multiplataforma**: la integración continua genera ahora a la vez los artefactos de la versión para Linux, macOS y Windows.
- **Alineación de versiones de dependencias**: se han sincronizado las dependencias del workspace en todo el proyecto para obtener compilaciones coherentes.
- **Imagen renovada**: se ha actualizado el logotipo del proyecto.

## Archivo de versiones

Descarga los binarios y las sumas de verificación más recientes desde la [página oficial de versiones](https://github.com/orbitbits/seedctl/releases).
