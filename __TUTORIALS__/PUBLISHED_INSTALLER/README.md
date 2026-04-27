# Após o push na main, você quer isso funcionando

```sh
https://evolvbits.github.io/smog/installer/linux.sh
```

Sem branch gh-pages, sem gambiarra manual, 100% via Actions.

## Pré-requisito (1 vez só no repo)

Vá em:

`Settings → Pages`

Em Build and deployment selecione:

Source: GitHub Actions

Isso é essencial. Sem isso o workflow não publica.

## Estrutura esperada

Seu repo já está perfeito:

```sh
installer/
 └── linux.sh
```

Não precisa mudar nada.

## Como o workflow vai funcionar

O GitHub Pages não publica o repo.
Ele publica o artefato gerado pelo workflow.

Então vamos gerar um diretório `_site` contendo:

```sh
_site/
 └── installer/
      └── linux.sh
```

E mandar isso pro Pages.

## Crie: .github/workflows/ci.yml

```yaml
name: Publish installer to GitHub Pages

on:
  push:
    branches: [ main ]

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: true

jobs:
  deploy:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Prepare _site
        run: |
          mkdir -p _site/installer
          cp installer/linux.sh _site/installer/linux.sh
          chmod +x _site/installer/linux.sh

      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: _site

      - name: Deploy to GitHub Pages
        uses: actions/deploy-pages@v4
```

## O que acontece quando você dá push

- Action roda
- Cria _site/installer/linux.sh
- Publica isso no Pages

Seu arquivo fica disponível em:

```sh
https://evolvbits.github.io/smog/installer/linux.sh
```

## Teste local depois do primeiro deploy

Abra no navegador:

```sh
https://evolvbits.github.io/smog/installer/linux.sh
```

Vai aparecer o script puro.

Perfeito para:

```sh
curl -fsSL https://evolvbits.github.io/smog/installer/linux.sh | bash
```

## Vantagem desse método

- Não precisa branch gh-pages
- Não precisa Jekyll
- Não precisa .nojekyll
- Publica apenas o que você quer
- Se amanhã quiser servir mais arquivos, é só copiar para _site

## Dica profissional

Se quiser depois servir também:

```sh
installer/macos.sh
installer/freebsd.sh
```

Basta trocar o step:

```sh
cp -r installer _site/
```

E pronto.
