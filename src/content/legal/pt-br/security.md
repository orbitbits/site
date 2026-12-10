---
title: "Política de Segurança"
description: "Práticas de segurança e diretrizes para comunicação de vulnerabilidades nos projetos da OrbitBits."
intro: "Esta página descreve como as vulnerabilidades de segurança nos projetos e serviços da OrbitBits devem ser comunicadas."
source_hash: "5dd0ed53becc"
---

## Como comunicar uma vulnerabilidade

Se você encontrar uma vulnerabilidade de segurança em um projeto ou serviço da {{ site_title }}, comunique-a de forma privada para [{{ email }}](mailto:{{ email }}). Não abra uma issue pública nem divulgue os detalhes antes que ela tenha sido analisada e tratada.

Inclua, quando possível:

- o projeto, a versão e o ambiente afetados;
- uma descrição do problema e de seu impacto;
- os passos para reproduzi-lo;
- uma sugestão de correção.

Não envie dados pessoais de outras pessoas, chaves privadas nem outros segredos.

## O que esperar

Analisamos os relatos legítimos, mantemos você informado e trabalhamos em uma correção. Estes são projetos voluntários e independentes; por isso, não prometemos prazos fixos de resposta nem oferecemos recompensa por bugs (bug bounty). Temos satisfação em dar crédito a quem fez o relato e deseja ser citado.

## Pesquisa de boa-fé

Faça testes somente em sistemas e dados que sejam seus ou que você tenha autorização para usar. Evite interromper serviços ou acessar informações de outras pessoas.

## Abrangência

Esta política abrange os repositórios, sites e repositórios de pacotes oficiais da {{ site_title }} e do ARGVUS. Comunique problemas em dependências de terceiros aos respectivos mantenedores.

## Assinaturas de pacotes

Os pacotes em nossos repositórios oficiais são assinados com a chave da {{ site_title }}. Confira se a impressão digital corresponde antes de confiar nela:

```
DE28 149E 82A4 6E51 82C4  2E71 6FC4 9061 3020 3368
```

As instruções de configuração estão em [packages.orbitbits.com](https://packages.orbitbits.com/).
