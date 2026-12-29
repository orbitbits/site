---
title: "O Tildr 0.3.4 protege melhor seus arquivos e segredos"
description: "O Tildr 0.3.4 corrige 29 problemas. Ele preserva arquivos que não gerencia, guarda o conteúdo real dos seus segredos, sincroniza com segurança e mantém um perfil ativo por máquina."
author_description: "Fundador e CEO da OrbitBits, onde lidera a visão estratégica, a direção técnica e o desenvolvimento de produtos da organização. É responsável pela concepção e criação dos projetos iniciais da empresa, incluindo Tildr, Smog, SeedCTL e ARGVUS. É formado em Análise e Desenvolvimento de Sistemas e tem mais de 10 anos de experiência em desenvolvimento de software, com foco em arquitetura, engenharia e criação de soluções tecnológicas."
source_hash: "c83f7ad9eb72"
---

O Tildr 0.3.4 já está disponível. Esta versão trata de uma coisa só: seus arquivos. Revisamos cada comando que move, substitui ou remove algo no seu diretório pessoal e corrigimos 29 problemas na forma como o Tildr lida com arquivos, segredos e sincronização.

> **Você guarda segredos no Tildr?** Leia **Antes de atualizar**. Pacotes criptografados criados pela versão 0.3.3 ou anterior podem não conter o conteúdo dos seus arquivos.

## O que o Tildr não gerencia fica onde está

Alguns comandos supunham que tudo o que encontravam no seu diretório pessoal pertencia ao Tildr. Agora eles verificam antes:

- **`tildr restore`** não substitui mais um arquivo comum seu. Ele confere todos os arquivos antes de mover o primeiro e não altera nada se houver conflito.
- **`tildr unlink`**, **`tildr del`** e **`tildr group unlink`** só removem links simbólicos que apontam para o seu repositório do Tildr. Links que você criou para outra coisa são mantidos.
- **`tildr add`** recusa o diretório pessoal inteiro, o próprio repositório e qualquer diretório que o contenha. Com vários arquivos, valida todos antes de mover algum.
- **`tildr apply --force`** e **`tildr restore --force`** enviam para a lixeira os arquivos que substituem, em vez de apagá-los.
- **`tildr profile del`** lista as variantes que diferem dos seus arquivos compartilhados, pede confirmação e as move para a lixeira.

## Segredos que você consegue restaurar de verdade

Esta é a correção mais importante da versão. Quando um segredo registrado também era gerenciado pelo Tildr, o pacote criptografado podia guardar o link simbólico no lugar do arquivo. Em uma máquina nova, não havia o que restaurar.

- O pacote agora guarda o **conteúdo** de cada arquivo.
- Os dados vão direto para o GPG. O Tildr não grava mais um arquivo temporário sem criptografia dentro do repositório.
- **`tildr secret decrypt`** lista os arquivos locais que são diferentes e pergunta antes de substituí-los.
- **`tildr sync`** mantém o pacote existente quando falta um segredo na máquina, em vez de trocá-lo por um incompleto.
- **`tildr mv`** mantém o registro e o pacote de acordo com o novo caminho.

## Sincronização sem surpresas

- Se houver um merge ou rebase inacabado, o Tildr para. Marcadores de conflito não entram mais em um commit por acidente, e sua resolução manual não é desfeita.
- A primeira sincronização com um remoto vazio agora funciona.
- Quando há conflito, o Tildr desfaz o merge que iniciou e explica como resolver.

## Um perfil ativo por máquina

O perfil ativo ficava em um arquivo versionado. Por isso, escolher `work` no notebook podia mudar também o desktop depois de sincronizar. Agora a escolha fica em cada máquina, em `.tildr/local.json`, que o Git ignora. Seu perfil atual continua valendo até você escolher outro.

## Links esquecidos são encontrados

Quando um arquivo era apagado em outra máquina, o link quebrado ficava para trás e nenhum comando percebia. O Tildr agora registra os links que cria: `tildr status` e `tildr doctor` informam os quebrados, e `tildr apply` os remove.

## Resultados em que você pode confiar

- `tildr doctor` retorna um código de erro quando encontra um problema e também verifica seus segredos.
- `tildr status --json` sempre imprime JSON válido e retorna um código de erro quando algo está errado.
- `tildr git status` não informa mais que o repositório está limpo quando o próprio Git falhou.

## Correções menores

- `-n` agora é a forma curta de `--dry-run` em todos os comandos. O antigo `-d` continua funcionando.
- `tildr edit` aceita editores com argumentos, como `code --wait`, e consulta `VISUAL` antes de `EDITOR`.
- `tildr cat` funciona com arquivos binários.
- `tildr backup` inclui o horário no nome do arquivo, então um segundo backup no mesmo dia não substitui o primeiro. Só você pode ler o arquivo.
- `tildr init` mantém o repositório que você já tinha configurado.
- `tildr add --nolink` agora ignora exatamente o arquivo escolhido, e não outros com o mesmo nome.

## Antes de atualizar

**Se você usa `tildr secret`,** refaça o pacote depois de atualizar. Faça isso em uma máquina que ainda tenha os arquivos originais e antes de apagar ou trocar qualquer computador:

```sh
tildr secret encrypt
tildr sync
```

Depois, rode `tildr doctor`. Ele avisa se uma versão antiga deixou um arquivo sem criptografia no repositório.

**Se você usa o Tildr em scripts,** lembre-se de que `tildr doctor` e `tildr status --json` agora podem retornar um código de erro, então um script que ignorava problemas pode parar.

## Obtenha o Tildr 0.3.4

No Linux:

```sh
curl -fsSL https://orbitbits.com/tildr/linux.sh | sh
```

No macOS:

```sh
curl -fsSL https://orbitbits.com/tildr/macos.sh | sh
```

Se você instalou o Tildr pelos repositórios da OrbitBits para APT, RPM ou [pacman](/blog/orbitbits-packages-for-arch-linux/), a nova versão chega com as atualizações normais do sistema.

Os binários, os checksums assinados e a lista de mudanças estão na [página de releases](https://github.com/orbitbits/tildr/releases/tag/v0.3.4).

[Instalar o Tildr](/tildr/#install){:.orbitbits-btn .orbitbits-btn--dark}
[Ler a documentação](/tildr/documentation/){:.orbitbits-btn .orbitbits-btn--dark-outline}
