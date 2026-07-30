Este projeto utiliza agentes especializados em `.agents/`.

Comandos disponíveis:
- `@reviewer`   — Code review (todos os tipos de arquivo)
- `@frontend`   — Frontend (SCSS, JS, HTML, Liquid)
- `@backend`    — Backend (Ruby, Shell, plugins Jekyll)
- `@docs`       — Documentação (arquivos `_docs/*.md`)

Quando o usuário chama `@agentname`, o arquivo `.agents/<agentname>.md` é carregado como contexto adicional.
