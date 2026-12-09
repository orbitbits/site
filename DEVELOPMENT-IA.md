# DEVELOPMENT

Este documento explica como usar o opencode com os agentes do projeto para desenvolver o site.

## Índice

- [Conceito](#conceito)
- [Fluxo de trabalho](#fluxo-de-trabalho)
- [Agentes](#agentes)
- [Exemplos práticos](#exemplos-praticos)
  - [Adicionar um botão novo](#adicionar-um-botao-novo)
  - [Criar um post no blog](#criar-um-post-no-blog)
  - [Corrigir um bug no CSS](#corrigir-um-bug-no-css)
  - [Adicionar uma página de documentação](#adicionar-uma-pagina-de-documentacao)
  - [Code review antes de finalizar](#code-review-antes-de-finalizar)
- [Comandos úteis](#comandos-uteis)
- [Regras importantes](#regras-importantes)

---

## Conceito

O opencode é uma ferramenta que conecta você a uma IA que edita os arquivos do projeto diretamente. Os **agentes** (em `.agents/`) são instruções especializadas que dizem à IA como se comportar em cada tipo de tarefa.

**Você não precisa "instalar" ou "rodar" os agentes.** Eles são apenas arquivos de contexto — quando você menciona `@frontend`, a IA carrega automaticamente o arquivo `.agents/frontend.md` e age como um especialista naquele domínio.

## Fluxo de trabalho

```
1. Você descreve o que quer fazer
2. Você chama @agente para ativar a especialidade certa
3. A IA lê o agente + seus arquivos e executa
4. Você verifica o resultado
5. (Opcional) Chama @reviewer para revisar
6. Build final com npm run build
```

> **Nunca peça commit.** A IA nunca deve commitar. Você decide quando commitar manualmente.

## Agentes

| @comando | Arquivo | Quando usar |
|----------|---------|-------------|
| `@frontend` | `.agents/frontend.md` | Alterar Astro, SCSS, JS, Bootstrap, componentes |
| `@backend` | `.agents/backend.md` | Alterar TypeScript do build, Shell, integrações do Astro, CI |
| `@docs` | `.agents/documentation.md` | Criar/editar documentação em `src/content/docs/` |
| `@reviewer` | `.agents/reviewer.md` | Revisar o que foi feito antes de finalizar |

Você pode chamar múltiplos agentes em uma mesma conversa se a tarefa exigir (ex.: `@frontend` + `@docs` para criar um componente e documentá-lo).

## Exemplos práticos

### Adicionar um botão novo

```
@frontend

Adicione um botão "Download para Linux" na página seedctl.
Ele deve abrir o link https://github.com/orbitbits/seedctl/releases em nova aba.
Use o estilo dos botões existentes (`.orbitbits-btn`) e coloque um ícone Bootstrap.
```

A IA vai:
1. Ler o agente `frontend.md` para entender as convenções (BEM, Bootstrap, etc.)
2. Procurar o arquivo da página seedctl
3. Ver como os botões existentes são estruturados
4. Adicionar o novo botão seguindo o mesmo padrão
5. Mostrar o que foi alterado

### Criar um post no blog

Quero criar um post sobre o lançamento da versão 0.3.0 do Smog.

```
Crie um post sobre o Smog 0.3.0 em src/content/posts/, com published: false.
- Título: "Smog 0.3.0: Nova versão disponível"
- Tags: smog, release
```

A IA vai:
1. Copiar o front matter de um post existente
2. Criar `src/content/posts/AAAA-MM-DD-smog-030.md`
3. Editar o conteúdo

### Corrigir um bug no CSS

```
@frontend

No post, os links dentro do artigo estão azuis.
Quando passo o mouse, ficam brancos — mas o fundo é branco, então some.
Corrija o hover dos links dentro de .post__article para #116b78.
```

### Adicionar uma página de documentação

```
@docs

Preciso de uma página "Entropy Modes" para o SeedCTL 0.2.5.
Deve vir depois da página "Quick Start" na sidebar.
Cria o arquivo em src/content/docs/seedctl/documentation/0.2.5/entropy-modes.md.
O front matter deve ter part: 2, section: "Getting Started".
Explica os modos: diceware, coin flip, e random byte.
```

### Code review antes de finalizar

Depois que a IA fizer várias alterações, peça uma revisão:

```
@reviewer

Revise todas as alterações que fizemos até agora.
Verifique se algo quebra o build ou foge das convenções do projeto.
```

A IA vai inspecionar o diff e apontar problemas com severidade BLOCKER, WARNING ou NIT.

---

## Comandos úteis

| Comando | O que faz |
|---------|-----------|
| `npm run dev` | Inicia servidor local em `http://localhost:4000` |
| `npm run stop` | Para o servidor de desenvolvimento em execução |
| `npm run check` | Verificação de tipos |
| `npm run build` | Build de produção em `dist/` |
| `npm run verify` | Verifica links e âncoras internas de `dist/` |

## Regras importantes

- **Nunca peça commit.** A IA nunca deve commitar. Você faz isso manualmente.
- **Sempre teste** com `npm run build` antes de considerar pronto.
- Um agente não substitui uma instrução clara — você ainda precisa dizer **o que** fazer. O agente só garante que a IA siga as convenções corretas.
- Se a IA fizer algo errado, aponte o erro e peça para corrigir — ela aprende com o contexto da conversa.
- Para tarefas que envolvem frontend + backend + docs, chame os agentes um por um no início da conversa, ou simplesmente descreva tudo e deixe a IA pedir o contexto que precisar.
