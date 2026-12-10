---
title: "SeedCTL 0.2.4 — assinatura a frio, suporte a macOS e licença GPLv3"
description: "O SeedCTL 0.2.4 traz assinatura a frio offline para EVM e Bitcoin (PSBT), um instalador para macOS e a mudança de licença para GPLv3, ampliando seu papel como uma ferramenta de carteira segura e air-gapped."
author_description: "Fundador e CEO da OrbitBits, onde lidera a visão estratégica, a direção técnica e o desenvolvimento de produtos da organização. É responsável pela concepção e criação dos projetos iniciais da empresa, incluindo Tildr, Smog, SeedCTL e ARGVUS. É formado em Análise e Desenvolvimento de Sistemas e tem mais de 10 anos de experiência em desenvolvimento de software, com foco em arquitetura, engenharia e criação de soluções tecnológicas."
source_hash: "59753c6090f7"
---

O SeedCTL 0.2.4 já está disponível, com várias atualizações significativas que ampliam seus recursos para além da geração de seeds, alcançando a assinatura offline de transações, o suporte a plataformas e o alinhamento de licenciamento.

## Assinatura a frio (assinatura offline de transações)

O principal destaque desta versão é a **assinatura a frio (cold signing)**: a capacidade de assinar transações em uma máquina air-gapped sem expor a chave privada a um ambiente conectado à rede.

### EVM (Ethereum, BSC, Polygon etc.)

O SeedCTL agora oferece suporte à assinatura de hexadecimais brutos de transações não assinadas para qualquer rede compatível com EVM, usando a crate `alloy`. O fluxo é simples:

1. Obtenha o hexadecimal da transação não assinada em uma carteira somente de observação (watch-only), por exemplo Rabby ou MetaMask.
2. O SeedCTL deriva a chave privada a partir da seed.
3. A chave privada assina o hexadecimal usando o chain ID especificado (por exemplo, `1` para Ethereum, `56` para BSC).
4. O SeedCTL gera o hexadecimal da transação assinada, pronto para ser transmitido.

Isso possibilita um fluxo de assinatura totalmente offline: monte e revise a transação em uma máquina conectada, transfira o hexadecimal não assinado para a máquina air-gapped via USB, assine com o SeedCTL e leve o hexadecimal assinado de volta para transmiti-lo.

### Bitcoin (PSBT / BIP-174)

Para Bitcoin, o SeedCTL adota o padrão **PSBT (Partially Signed Bitcoin Transaction)**, definido na [BIP-174](https://github.com/bitcoin/bips/blob/master/bip-0174.mediawiki). É o mesmo protocolo usado por carteiras de hardware como Ledger e Trezor, e funciona perfeitamente com o Electrum.

O fluxo:

1. A carteira online (por exemplo, Electrum) cria um arquivo `.psbt`.
2. Transfira o arquivo para a máquina air-gapped.
3. O SeedCTL lê a PSBT, aplica a assinatura usando a chave privada derivada e gera uma PSBT totalmente assinada.
4. Leve a PSBT assinada de volta à carteira online para transmiti-la.

Isso faz do SeedCTL uma alternativa viável às carteiras de hardware em fluxos de assinatura offline.

## Instalador para macOS

O SeedCTL agora inclui um script oficial de instalação para macOS, ao lado das opções já existentes para Linux e Windows:

```shell
# Install
bash <(curl -fsSL https://orbitbits.com/seedctl/macos.sh)

# Uninstall
bash <(curl -fsSL https://orbitbits.com/seedctl/macos.sh) --uninstall
```

Essa novidade leva o SeedCTL às três principais plataformas de desktop, tornando-o acessível a um grupo maior de operadores.

## Licença GPLv3

O projeto passou a ser licenciado sob a **GPLv3**, reforçando o compromisso do SeedCTL com a liberdade de software e garantindo que todas as modificações e versões distribuídas continuem sendo de código aberto.

## Melhorias adicionais

- **Assinatura offline reforçada**: melhorias no tratamento do terminal e na validação de assinaturas nos fluxos de assinatura a frio.
- **Créditos do workspace**: a CLI agora exibe os créditos do workspace na saída de ajuda, para uma melhor atribuição.
- **Builds de release multiplataforma**: a CI agora produz os artefatos de release para Linux, macOS e Windows simultaneamente.
- **Versões de dependências alinhadas**: as dependências do workspace foram sincronizadas em todo o projeto para builds consistentes.
- **Identidade visual atualizada**: o logotipo do projeto foi renovado.

## Arquivo de versões

Baixe os binários e checksums mais recentes na [página oficial de releases](https://github.com/orbitbits/seedctl/releases).
