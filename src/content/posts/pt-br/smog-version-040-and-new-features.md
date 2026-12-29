---
title: "Smog 0.4.0 — código aberto, destruição mais segura e janela integrada"
description: "O Smog 0.4.0 é software livre sob a GPL-3.0. Ele recusa alvos perigosos, informa cada falha, mostra uma prévia, verifica o próprio trabalho e apaga discos inteiros com verificações rigorosas."
author_description: "Fundador e CEO da OrbitBits, onde lidera a visão estratégica, a direção técnica e o desenvolvimento de produtos da organização. É responsável pela concepção e criação dos projetos iniciais da empresa, incluindo Tildr, Smog, SeedCTL e ARGVUS. É formado em Análise e Desenvolvimento de Sistemas e tem mais de 10 anos de experiência em desenvolvimento de software, com foco em arquitetura, engenharia e criação de soluções tecnológicas."
source_hash: "f1766e8903c4"
---

O Smog 0.4.0 já está disponível. É a maior atualização desde o primeiro lançamento: o código-fonte é público, a ferramenta é mais rigorosa com o que aceita como alvo e informa exatamente o que fez e o que não conseguiu fazer.

## O Smog agora é código aberto

O Smog agora é software livre sob a **GPL-3.0**. Você pode ler, compilar, modificar e compartilhar o código, que está no [repositório público](https://github.com/orbitbits/smog).

Uma ferramenta que destrói dados exige muita confiança. Com o código aberto, você pode conferir como ela escolhe os alvos, o que grava e quando se recusa a continuar. O nome e o logo do Smog continuam reservados pela [Política de Marcas](https://github.com/orbitbits/smog/blob/main/TRADEMARK_POLICY.md).

## Alvos mais seguros

Um caminho digitado errado não deveria custar um sistema. Antes de gravar qualquer coisa, o Smog agora aplica regras mais rígidas:

- **Links simbólicos nunca são seguidos.** O link é removido e o arquivo para o qual ele aponta permanece intacto.
- **Caminhos críticos são recusados:** `/`, seu diretório home e todos os diretórios acima dele.
- **Pontos de montagem aninhados são ignorados** quando o alvo é uma pasta.
- **Dispositivos em uso são recusados,** inclusive os que estão abaixo de camadas LUKS, LVM e RAID.
- **O root só é aceito para dispositivos de bloco.** Arquivos e pastas são tratados com seu usuário comum.

## Veja antes de executar

A nova opção `--dry-run` lista o que seria destruído e não altera nada:

```text
$ smog reports --dry-run
  smog — Secure Data Erasure
  Scanning file(s)...
  reports/notes.txt  2 B
  reports/clients.csv  8.91 KiB
  reports/q3-draft.pdf  47.08 KiB
  ✓ Dry run: 3 file(s) (55.99 KiB), 0 other entries and 1 directories. Nothing was changed.
```

## Novas opções

| Opção | O que faz |
|---|---|
| `--dry-run` | Mostra o que seria feito, sem alterar nada |
| `--verify` | Lê de volta a última passagem e a compara antes de remover o arquivo |
| `--keep` | Sobrescreve o conteúdo, mas mantém o arquivo, com o mesmo tamanho |
| `--force` | Também destrói arquivos somente leitura que pertencem a você |
| `--free-space <DIR>` | Sobrescreve o espaço livre do sistema de arquivos que contém `DIR` |
| `--json` | Grava um relatório JSON na saída padrão, para scripts |
| `--completions <SHELL>` | Exibe um script de autocompletar para o seu shell |

Por exemplo, cinco passagens, com a última verificada:

```sh
smog secret.txt -n 5 --verify
```

## A destruição de discos inteiros deixa a fase experimental

Apagar um dispositivo de bloco agora é um recurso estável, construído em torno de uma ideia: você deve ter certeza de qual disco está prestes a apagar.

- O Smog mostra o modelo, o tamanho e as partições do dispositivo e, em seguida, pede que você digite uma frase de confirmação.
- Dispositivos somente leitura, vazios ou em uso são recusados.
- No modo discard, o Smog lê amostras do dispositivo ao final. Se os dados antigos ainda puderem ser lidos, a operação falha em vez de informar sucesso.

> **Aviso:** apagar um disco é irreversível. Execute `smog /dev/sdX --dry-run` primeiro e confira o dispositivo exibido.

## Uma janela integrada

O Smog continua sendo uma ferramenta de linha de comando e agora tem uma janela opcional para confirmação, progresso e resultados:

```sh
SMOG_USE_GUI=1 smog ~/my_folder
```

A janela faz parte do Smog e substitui os diálogos do Zenity. O trabalho só começa depois que a janela abre, então a falta de um ambiente gráfico nunca destrói nada. Fechar a janela interrompe a operação, e o relatório informa isso.

## Resultados em que você pode confiar

Toda falha agora é informada, e o código de saída reflete o que aconteceu:

- `0`: tudo foi feito;
- `1`: algo falhou, foi ignorado ou foi cancelado;
- `2`: uso inválido.

Combinado com `--json`, isso torna o Smog confiável em scripts e limpezas agendadas.

## Mais rápido, em mais máquinas

Esta versão renomeia cada arquivo uma única vez, sincroniza com o disco com menos frequência e gera os dados aleatórios em espaço de usuário. O binário também não exige mais um processador com AVX2, então funciona em máquinas x86_64 mais antigas.

## Antes de atualizar

Se você usa o Smog em scripts, revise estas mudanças:

- `-n` agora é o número **exato** de passagens. O padrão é 3 para arquivos e 1 para dispositivos e espaço livre.
- `SMOG_USE_ZENITY` foi substituída por `SMOG_USE_GUI`.
- `*` não corresponde mais a arquivos ocultos.
- Falhas retornam um código de saída diferente de zero, então um script que as ignorava pode passar a parar.

## Conheça os limites

Nenhum software pode prometer que todas as cópias dos seus dados desapareceram. SSDs mantêm blocos de reserva que a sobrescrita não alcança, e sistemas de arquivos como btrfs e zfs gravam dados novos em outros blocos, então conteúdo antigo e snapshots podem permanecer. O Smog avisa quando um arquivo está em um deles. A [documentação](/smog/documentation/) explica cada caso.

Para armazenamento com dados sensíveis, combine o Smog com criptografia de disco completo.

## Obtenha o Smog 0.4.0

Em qualquer distribuição Linux, em `x86_64`:

```sh
curl -fsSL https://orbitbits.com/smog/linux.sh | sh
```

O Smog também está disponível como pacote para Debian, Ubuntu, Fedora e Arch Linux. No Arch Linux, agora você pode escolher entre o AUR e o [novo repositório da OrbitBits para o pacman](/blog/orbitbits-packages-for-arch-linux/).

Os binários, os checksums assinados e a lista completa de mudanças estão na [página de releases](https://github.com/orbitbits/smog/releases/tag/v0.4.0).

[Instalar o Smog](/smog/#install){:.orbitbits-btn .orbitbits-btn--dark}
[Ler a documentação](/smog/documentation/){:.orbitbits-btn .orbitbits-btn--dark-outline}
