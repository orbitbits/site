---
title: "Tildr 0.4.0: veja, entenda e desfaça mudanças"
description: "O Tildr 0.4.0 traz oito novos comandos. Compare arquivos, desfaça operações, bloqueie segredos antes do Git e deixe cada máquina escolher seu perfil."
author_description: "Fundador e CEO da OrbitBits, onde lidera a visão estratégica, a direção técnica e o desenvolvimento de produtos da organização. É responsável pela concepção e criação dos projetos iniciais da empresa, incluindo Tildr, Smog, SeedCTL e ARGVUS. É formado em Análise e Desenvolvimento de Sistemas e tem mais de 10 anos de experiência em desenvolvimento de software, com foco em arquitetura, engenharia e criação de soluções tecnológicas."
source_hash: "c7eed317e1d6"
---

O Tildr 0.4.0 já está disponível. A versão 0.3.4 deixou seus arquivos mais seguros. Esta ajuda você a entender o que acontece com eles e oferece um caminho de volta quando algo dá errado. São oito comandos novos e melhorias em muitos dos que você já usa.

> **Você usa o Tildr em scripts?** Leia **Antes de atualizar**. O `tildr add` agora para quando um arquivo parece ser um segredo.

## Veja o que mudou e por quê

- **`tildr diff`** compara seu diretório pessoal com o repositório. Com duas opções `--profile`, compara dois perfis entre si.
- **`tildr why`** explica um arquivo: qual perfil está ativo, qual cópia está em uso e quais ficam ocultas por ela.
- **`tildr log`** mostra o histórico de um arquivo pelo caminho dele no seu diretório pessoal, mesmo depois de excluído.

## Mantenha uma mudança ou volte atrás

Alguns programas trocam o link por um arquivo comum ao salvar as configurações. Até agora, a saída era sobrescrever esse arquivo com a cópia do repositório. Agora você escolhe:

```sh
tildr diff ~/.gitconfig
tildr adopt ~/.gitconfig
```

O `tildr adopt` mantém a versão do seu diretório pessoal, move-a para o repositório e cria o link de novo.

Se mudar de ideia, **`tildr undo`** reverte a última operação que o Tildr registrou em um commit. Ele acrescenta um novo commit em vez de reescrever o histórico, por isso é seguro mesmo depois de uma sincronização.

**`tildr prune`** completa o conjunto: remove links para arquivos que não estão mais no repositório.

## Segredos barrados na entrada

O `tildr add` agora procura chaves privadas, tokens de acesso e arquivos como `.env` e `.netrc` antes de mover qualquer coisa. Você pode cancelar, criptografar o arquivo ou adicioná-lo como está. Para criptografar direto, use `--secret`:

```sh
tildr add --secret ~/.netrc
tildr secret status
```

**`tildr secret status`** informa quais segredos mudaram depois da última criptografia, sem pedir a senha.

## Cada máquina encontra seu perfil

Descreva suas máquinas uma vez, e o Tildr seleciona o perfil certo em cada uma pelo nome do host, pelo sistema operacional ou por uma variável de ambiente:

```sh
tildr profile match work --host 'work-*'
```

Um perfil escolhido com `tildr profile set` continua tendo prioridade. Execute `tildr profile set --auto` para voltar a seguir as regras.

## Execute seus próprios comandos

**`tildr hook`** executa um comando depois que o Tildr atualiza seus links ou recebe mudanças de outra máquina, por exemplo para recarregar um programa:

```sh
tildr hook add apply 'tmux source-file ~/.tmux.conf'
```

Os hooks acompanham o repositório, mas nunca são executados em uma máquina nova até você aprová-los nela com `tildr hook approve`.

## Outras melhorias

- **`tildr config`** lê e altera as configurações e confere cada valor antes de salvar.
- **`tildr backup restore`** recupera um backup e guarda uma cópia do repositório atual.
- **`tildr doctor --fix`** repara links ausentes e desatualizados.
- **`tildr suggest --add`** permite escolher em uma lista os arquivos sugeridos e agora conhece mais programas.
- **`tildr git`** executa qualquer comando do Git no seu repositório.
- `list`, `stats`, `doctor`, `profile list` e `apply --check` aceitam `--json`.
- O autocompletar do shell agora sugere seus arquivos, perfis e grupos.

Também revisamos e reorganizamos a [documentação](/tildr/documentation/).

## Antes de atualizar

- **Scripts e plugins de gerenciadores de arquivos:** sem um terminal, o `tildr add` recusa um arquivo que parece ser um segredo e não altera nada. Use `--secret` para criptografá-lo ou `--allow-secrets` para adicioná-lo como está.
- **Autocompletar do shell:** gere o script de novo com `tildr completions` para receber as novas sugestões.
- **Regras de perfil:** atualize todas as suas máquinas antes de usar `tildr profile match`. Versões antigas podem apagar as regras ao alterar seus perfis.

## Obtenha o Tildr 0.4.0

No Linux:

```sh
curl -fsSL https://orbitbits.com/tildr/linux.sh | sh
```

No macOS:

```sh
curl -fsSL https://orbitbits.com/tildr/macos.sh | sh
```

Se você instalou o Tildr pelos repositórios da OrbitBits para APT, RPM ou [pacman](/blog/orbitbits-packages-for-arch-linux/), a nova versão chega com as atualizações normais do sistema.

Os binários, os checksums assinados e a lista de mudanças estão na [página de versões](https://github.com/orbitbits/tildr/releases/tag/v0.4.0).

[Instalar o Tildr](/tildr/#install){:.orbitbits-btn .orbitbits-btn--dark}
[Ler a documentação](/tildr/documentation/){:.orbitbits-btn .orbitbits-btn--dark-outline}
