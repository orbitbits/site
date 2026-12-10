---
title: "O Smog já está disponível!"
description: "Transforme dados em ruído ilegível."
author_description: "Fundador e CEO da OrbitBits, onde lidera a visão estratégica, a direção técnica e o desenvolvimento de produtos da organização. É responsável pela concepção e criação dos projetos iniciais da empresa, incluindo Tildr, Smog, SeedCTL e ARGVUS. É formado em Análise e Desenvolvimento de Sistemas e tem mais de 10 anos de experiência em desenvolvimento de software, com foco em arquitetura, engenharia e criação de soluções tecnológicas."
source_hash: "e654831d0108"
---


Excluir um arquivo não é o mesmo que fazê-lo desaparecer.

A maioria dos sistemas é muito boa em remover referências. Um arquivo some da pasta, a lixeira parece vazia e a interface informa que o trabalho está feito. Mas, por baixo desse gesto familiar, vestígios recuperáveis ainda podem permanecer no disco, no espaço livre, em blocos antigos ou em superfícies de armazenamento nas quais você já nem pensa.

**O Smog já está disponível para ajudar você a lidar diretamente com esse problema.**

O Smog é uma CLI rápida, escrita em Rust, para sanitização controlada de dados. Ele foi projetado para os momentos em que a exclusão comum não basta e você quer uma forma explícita, conduzida pelo operador, de transformar dados sensíveis em ruído ilegível.

Ele não finge que excluir é o mesmo que ter privacidade.
Ele trata a destruição como um fluxo de trabalho intencional.

## Por que o Smog existe

Dados sensíveis têm o hábito de sobreviver à própria utilidade.

Exportações temporárias. Arquivos de carteira. Notas privadas. Credenciais antigas. Artefatos de build. Material de clientes. Logs. Arquivos compactados. Dados de teste. Coisas copiadas para um pen drive "só por um minuto" e esquecidas até a próxima limpeza.

O problema não é apenas que esses arquivos existem. O problema é que removê-los sem cuidado pode criar uma falsa sensação de segurança.

O Smog existe para quem quer uma ferramenta mais afiada nesses momentos: uma CLI que atua sobre arquivos, pastas, lixeira e dispositivos de armazenamento com sobrescrita deliberada, em vez de depender do caminho padrão de exclusão.

Ele foi feito para operadores que preferem ações explícitas, progresso visível e ferramentas que dizem o que estão fazendo.

## O que o Smog faz de diferente

O Smog não é um botão de lixeira mais bonito.

É um utilitário de sanitização de dados projetado para sobrescrever informações, de modo que o que resta já não sirva como informação. O resultado é uma névoa digital: uma superfície em que a estrutura original é substituída por ruído.

Isso torna o Smog útil quando você precisa limpar dados que não deveriam ser recuperáveis por meios comuns.

Com o Smog, você pode pensar na exclusão como uma operação controlada:

- escolher o alvo
- escolher o nível de esforço
- observar o processo
- remover material sensível com intenção

Essa diferença importa. Ela transforma "eu excluí" em "eu sanitizei deliberadamente".

## Feito para fluxos de trabalho preocupados com segurança

O Smog é especialmente útil se você trabalha perto de material sensível: pesquisa de segurança, fluxos com criptoativos, documentos privados, arquivos de infraestrutura, artefatos de desenvolvimento ou qualquer ambiente em que dados antigos não deveriam permanecer mais do que o necessário.

Ele foi projetado para cenários práticos como:

- destruir arquivos sensíveis individuais
- sanitizar árvores de diretórios inteiras
- limpar o conteúdo da lixeira de forma mais deliberada
- reduzir vestígios de material excluído anteriormente
- tratar unidades removíveis antes de reutilizá-las ou descartá-las
- montar rotinas de limpeza em torno de alvos explícitos

A questão não é drama. A questão é controle.

Quando um arquivo importa o suficiente para ser protegido, sua remoção também deve ser intencional.

## Uma CLI que fica perto do operador

O Smog prioriza o terminal porque a limpeza de dados sensíveis muitas vezes pertence a scripts, checklists operacionais e fluxos repetíveis.

Você pode usá-lo manualmente quando precisa destruir algo agora mesmo, ou integrá-lo a hábitos em torno de exportações, pastas temporárias, dispositivos removíveis e limpeza após tarefas sensíveis.

Ele oferece um fluxo direto:

**Aponte os dados. Execute a operação. Veja-a terminar. Siga em frente.**

Isso faz do Smog uma boa escolha para quem já confia na linha de comando como o lugar onde o trabalho sério acontece.

## Por que Rust importa aqui

O Smog é escrito em Rust porque esse tipo de ferramenta deve ser rápido, previsível e nativo.

A destruição de dados não deveria parecer um script frágil montado com trechos antigos de shell. O Smog é distribuído como um binário focado, com uma função clara: receber alvos explícitos e executar uma sanitização controlada com retorno visível.

Assim, você tem uma ferramenta para manter à mão em uso operacional real, e não apenas um comando avulso que precisa redescobrir toda vez que algo sensível tem de ser removido.

## Mais do que arquivos

O Smog foi moldado para diferentes superfícies de limpeza.

Arquivos e diretórios são os alvos óbvios, mas vestígios sensíveis nem sempre ficam organizados dentro da árvore de arquivos atual. Mídias removíveis podem exigir tratamento deliberado. Diretórios de lixeira podem virar uma pilha silenciosa de coisas que foram "excluídas", mas nunca realmente tratadas como sensíveis.

O Smog dá a esses casos um único modelo mental:

**Se os dados não devem mais ser legíveis, empurre-os para o ruído.**

Isso não elimina a necessidade de discernimento. O hardware de armazenamento, o comportamento de SSDs, detalhes do sistema de arquivos, backups, snapshots e sincronização em nuvem podem afetar o que "apagado" realmente significa. Mas o Smog oferece um fluxo local de sanitização mais forte que a exclusão padrão e mantém esse fluxo explícito.

## Para a limpeza que você não deveria adiar

Toda pessoa técnica tem um cemitério de arquivos antigos.

O arquivo compactado que deveria ter sido removido.
A chave copiada que só deveria existir temporariamente.
O dump de banco de dados de um teste.
O documento exportado para uma transferência rápida.
A pasta que você vive prometendo revisar antes de excluir.

O Smog é para o momento em que você para de adiar essa limpeza.

Ele ajuda você a remover material sensível com a seriedade que isso merece, sem transformar o processo em cerimônia.

## Um padrão melhor para exclusões sensíveis

O Smog não pretende substituir toda operação comum de exclusão. Você não precisa de uma ferramenta de sanitização de dados para cada arquivo de cache ou download inofensivo.

Mas, quando os dados importam, o Smog é o melhor padrão.

Use-o quando a pergunta não for "Consigo esconder isso do gerenciador de arquivos?", e sim "Consigo reduzir a chance de essa informação continuar recuperável?"

Essa mudança é o ponto central.

## O Smog já está disponível

O Smog já está disponível como parte do conjunto de ferramentas da OrbitBits.

Se o seu processo de limpeza ainda depende da exclusão comum para material sensível, este é um bom momento para acrescentar uma ferramenta mais forte ao seu fluxo de trabalho.

Transforme dados em ruído ilegível.
Torne intencional a remoção do que é sensível.
Deixe os vestígios antigos desaparecerem na névoa.


[Instalar o Smog](/smog/#install){:.orbitbits-btn .orbitbits-btn--dark}
[Explorar o Smog](/smog/){:.orbitbits-btn .orbitbits-btn--dark-outline}
