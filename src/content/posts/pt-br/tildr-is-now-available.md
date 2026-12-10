---
title: "O Tildr já está disponível!"
description: "Gerencie e reproduza seu diretório HOME de forma declarativa."
author_description: "Fundador e CEO da OrbitBits, onde lidera a visão estratégica, a direção técnica e o desenvolvimento de produtos da organização. É responsável pela concepção e criação dos projetos iniciais da empresa, incluindo Tildr, Smog, SeedCTL e ARGVUS. É formado em Análise e Desenvolvimento de Sistemas e tem mais de 10 anos de experiência em desenvolvimento de software, com foco em arquitetura, engenharia e criação de soluções tecnológicas."
source_hash: "b7f02f96bafd"
---

Seu diretório pessoal não é apenas uma pasta.

Ele é o seu shell, o seu editor, os seus aliases, a sua identidade no Git, os seus hábitos de terminal, os seus pequenos scripts, os ajustes específicos de cada máquina e todas as pequenas decisões que fazem um computador parecer seu.

E se você já mudou para uma máquina nova, reinstalou um sistema ou tentou reproduzir sua configuração depois de meses de pequenas mudanças, já conhece o problema: seu `$HOME` aos poucos vira um organismo vivo, difícil de explicar, difícil de copiar e fácil de perder.

**O Tildr já está disponível para tornar esse estado intencional.**

O Tildr é uma CLI rápida, escrita em Rust, para gerenciar seu diretório pessoal de forma declarativa. Ele ajuda você a transformar as partes importantes do `$HOME` em uma configuração apoiada em repositório, que pode ser inspecionada, versionada, sincronizada e aplicada novamente quando necessário.

Não como uma pilha bagunçada de arquivos copiados.
Não como um ritual particular que você precisa relembrar do zero.

Como um estado reproduzível do diretório pessoal.

## Por que o Tildr existe

Dotfiles são infraestrutura pessoal.

Eles decidem a rapidez com que seu terminal abre, como seu editor se comporta, como seu shell completa comandos, como seus commits do Git são assinados, como seus prompts aparecem e como suas ferramentas conversam entre si. Mesmo assim, a maioria de nós ainda gerencia essa infraestrutura com uma mistura de cópias manuais, scripts pela metade, anotações antigas e pastas do tipo "depois eu arrumo".

O Tildr parte de uma ideia diferente:

**Seu diretório pessoal deve ter uma fonte da verdade.**

Com o Tildr, os arquivos que você escolhe gerenciar ficam em um repositório dentro do seu diretório pessoal. O seu `$HOME` ativo recebe links simbólicos que apontam de volta para esse repositório. Assim, sua configuração real permanece organizada, versionável e portátil, enquanto o sistema continua vendo os arquivos exatamente onde espera.

Você mantém o modelo Unix nativo.
E ganha um fluxo controlado em torno dele.

## Feito para quem realmente vive no terminal

O Tildr foi projetado para o uso diário, não apenas para a configuração inicial.

É o tipo de ferramenta que você mantém por perto enquanto seu ambiente evolui: adicione um arquivo de configuração quando ele se tornar importante, confira o que está sendo gerenciado, repare links simbólicos depois de mudanças, sincronize o repositório e siga em frente. O objetivo não é tornar seu fluxo de trabalho abstrato. É torná-lo previsível.

Isso importa quando você gerencia coisas como:

- perfis de shell e aliases
- configuração do editor
- ajustes de terminal e prompt
- configuração do Git
- fluxos relacionados a SSH
- scripts e pequenos utilitários
- padrões de configuração específicos de cada máquina
- arquivos sensíveis que exigem um tratamento mais cuidadoso

O Tildr é especialmente útil se você usa mais de uma máquina, reinstala com frequência, se importa com reprodutibilidade ou simplesmente quer que sua configuração deixe de depender de memória e sorte.

## O que o torna útil

O Tildr se concentra nos detalhes práticos que fazem um gerenciador de dotfiles virar o seu padrão, em vez de mais um experimento.

**Estado apoiado em repositório**

Seus arquivos gerenciados ficam em um repositório de verdade. Você pode inspecioná-lo, fazer commits, revisar alterações, enviá-lo, cloná-lo, fazer backup e entender o que está acontecendo.

**Aplicação baseada em links simbólicos**

O Tildr mantém seus arquivos disponíveis nos caminhos normais dentro de `$HOME` por meio de links simbólicos. As ferramentas não precisam saber nada de especial. Seu shell, editor, terminal e Git continuam funcionando como esperado.

**CLI nativa e rápida**

O Tildr é escrito em Rust, por isso é ágil e direto. Foi feito para ser uma pequena ferramenta operacional que você pode executar com frequência, sem cerimônia.

**Fluxo de trabalho compatível com Git**

Fica mais fácil versionar e sincronizar sua configuração. Em vez de se perguntar qual máquina tem a cópia mais recente do `.zshrc` ou do `nvim`, você pode tratar seu ambiente como um projeto.

**Visibilidade quando as coisas divergem**

Uma configuração reproduzível só é útil se você consegue ver quando ela deixa de estar em ordem. O Tildr permite inspecionar arquivos gerenciados, links ausentes, links quebrados e estados que precisam de atenção.

**Projetado para Linux e macOS**

Se o seu fluxo de trabalho transita entre ambientes do tipo Unix, o Tildr foi moldado para esse mundo: `$HOME`, links simbólicos, Git, ferramentas de shell e hábitos centrados no terminal.

## Um padrão melhor para dotfiles

O melhor gerenciador de dotfiles não é o que tem mais mágica.

É aquele em que você confia o bastante para usar todos os dias.

O Tildr foi intencionalmente construído em torno de comportamento explícito. Ele não pede que você entregue seu diretório pessoal a um sistema opaco. Ele oferece um repositório, um modelo claro e comandos que facilitam o controle do ciclo de vida dos seus arquivos.

Isso faz dele um ótimo padrão se você quer:

- uma forma limpa de reunir suas configurações importantes
- uma configuração reproduzível para máquinas novas
- menos cópias manuais entre sistemas
- um histórico do seu ambiente apoiado em Git
- um fluxo de trabalho próximo do comportamento normal do Unix
- a confiança de que seus dotfiles não estão espalhados por toda parte

Quando o Tildr passa a fazer parte do seu fluxo de trabalho, configurar uma máquina nova deixa de parecer arqueologia e passa a ser a aplicação de um estado conhecido.

## Para instalações limpas, máquinas novas e o você do futuro

Existe um tipo particular de frustração que só aparece quando você está configurando uma máquina e percebe que sua configuração "de verdade" nunca foi registrada.

O alias que falta.
O plugin do editor que você esqueceu.
O comportamento do Git que parece um pouco errado.
O ajuste de terminal que você sabe que mudou em algum lugar.
O arquivo de shell que existe em um notebook, mas não no outro.

O Tildr foi feito para esse momento.

Ele dá ao você do futuro um lugar para consultar e um fluxo para repetir. Seu ambiente pode se tornar algo que você leva adiante, em vez de algo que reconstrói por instinto.

## Comece pelos arquivos que importam

Você não precisa migrar todo o seu diretório pessoal em uma única tarde dramática.

Comece pelos arquivos em que você mais mexe. A configuração do shell. A do Git. A do editor. Os ajustes do terminal. As coisas que fazem uma máquina nova ficar imediatamente utilizável.

Depois, deixe seu repositório do Tildr crescer junto com seu fluxo de trabalho.

Passos pequenos, inspecionáveis e deliberados são o objetivo.

## O Tildr já está disponível

O Tildr já está disponível como parte do conjunto de ferramentas da OrbitBits.

Se seus dotfiles ainda estão espalhados entre máquinas, copiados à mão ou presos em scripts de instalação antigos, este é um bom momento para dar a eles um lar apropriado.

Torne seu `$HOME` declarativo.
Torne-o reproduzível.
Torne-o seu, de propósito.

[Instalar o Tildr](/tildr/#install){:.orbitbits-btn .orbitbits-btn--dark}
[Explorar o Tildr](/tildr/){:.orbitbits-btn .orbitbits-btn--dark-outline}
