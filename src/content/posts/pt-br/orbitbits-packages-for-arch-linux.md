---
title: "Pacotes da OrbitBits agora disponíveis para Arch Linux"
description: "A OrbitBits agora tem um repositório pacman assinado. Instale o Smog e o Tildr no Arch Linux com o pacman e receba novas versões nas atualizações normais do sistema."
author_description: "Fundador e CEO da OrbitBits, onde lidera a visão estratégica, a direção técnica e o desenvolvimento de produtos da organização. É responsável pela concepção e criação dos projetos iniciais da empresa, incluindo Tildr, Smog, SeedCTL e ARGVUS. É formado em Análise e Desenvolvimento de Sistemas e tem mais de 10 anos de experiência em desenvolvimento de software, com foco em arquitetura, engenharia e criação de soluções tecnológicas."
source_hash: "31094939b9b8"
---

A OrbitBits agora tem um repositório de pacotes oficial para Arch Linux. **Smog** e **Tildr** são os dois primeiros produtos nele: instale-os com o `pacman` e receba novas versões nas atualizações normais do sistema.

O repositório se junta aos que já mantemos para APT e RPM, todos servidos em [packages.orbitbits.com](https://packages.orbitbits.com) e assinados com a mesma chave da OrbitBits.

## Pacotes disponíveis

| Pacote | Versão | Descrição |
|---|---|---|
| `smog` | 0.4.0 | Sobrescreve arquivos, pastas, espaço livre e dispositivos de bloco |
| `tildr` | 0.3.3 | Gerencia e reproduz seu diretório HOME com links simbólicos e Git |

Os dois pacotes são compilados para `x86_64`.

## Configure o repositório

Você só precisa fazer isso uma vez.

**1. Baixe a chave da OrbitBits e confira a impressão digital:**

```sh
curl -fsSL https://packages.orbitbits.com/keys/orbitbits.gpg -o /tmp/orbitbits.gpg
gpg --show-keys --with-fingerprint /tmp/orbitbits.gpg
```

Continue somente se a impressão digital for exatamente esta:

```text
DE28 149E 82A4 6E51 82C4  2E71 6FC4 9061 3020 3368
```

**2. Adicione a chave ao pacman e assine-a localmente:**

```sh
sudo pacman-key --add /tmp/orbitbits.gpg
sudo pacman-key --lsign-key DE28149E82A46E5182C42E716FC4906130203368
```

**3. Adicione o repositório ao `/etc/pacman.conf`:**

```sh
curl -fsSL https://packages.orbitbits.com/arch/orbitbits.conf | sudo tee -a /etc/pacman.conf
```

**4. Atualize o sistema e instale o que precisar:**

```sh
sudo pacman -Syu
sudo pacman -S smog tildr
```

A partir daí, `sudo pacman -Syu` atualiza os pacotes da OrbitBits junto com o restante do sistema.

## O mesmo binário, assinado

Cada pacote traz o mesmo binário que publicamos na release do GitHub daquela versão. Nada é compilado de novo e nada é baixado durante a instalação.

Os pacotes e o banco de dados do repositório são assinados, e a configuração acima usa `SigLevel = Required`. O pacman recusa um pacote sem uma assinatura válida de uma chave em que você confia.

## Repositório ou AUR?

Os pacotes `smog-bin` e `tildr-bin` do AUR continuam disponíveis, e as duas opções instalam o mesmo programa. Escolha a que combina com sua rotina:

- **Repositório da OrbitBits:** instala e atualiza apenas com o `pacman`, e nada é montado na sua máquina.
- **AUR:** é a melhor opção se você já usa um assistente do AUR e prefere revisar cada `PKGBUILD`.

Apenas um dos dois pode estar instalado por vez. Para migrar do AUR para o repositório, configure-o como mostrado acima e instale o novo pacote. O pacman pergunta se deve remover o antigo:

```sh
sudo pacman -S smog
sudo pacman -S tildr
```

A configuração e os arquivos do Tildr permanecem onde estão.

## O que vem a seguir

O pacote para Arch Linux agora faz parte do processo de release dos dois produtos. As novas versões do Smog e do Tildr chegarão ao APT, ao RPM e ao pacman a partir da mesma release.

Se algo não funcionar como esperado, abra uma issue no repositório do [Smog](https://github.com/orbitbits/smog/issues) ou do [Tildr](https://github.com/orbitbits/tildr/issues).

[Conhecer o Smog](/smog/){:.orbitbits-btn .orbitbits-btn--dark}
[Conhecer o Tildr](/tildr/){:.orbitbits-btn .orbitbits-btn--dark-outline}
