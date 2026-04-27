# Isso cria uma chave que só consegue escrever no repo público evolvbits.github.io — e não pertence a nenhum usuário

Visão do fluxo

evolvbits/site (privado)
        │
        │ GitHub Actions (SSH key)
        ▼
evolvbits.github.io (público)

1 - Gerar a chave SSH (na sua máquina)

```sh
ssh-keygen -t ed25519 -C "evolvbits" -f evolvbits -N ""
```

Vai gerar:

evolvbits        (privada)
evolvbits.pub    (pública)

2 - Adicionar a chave pública como Deploy Key no repo público

Abra o repo:

evolvbits /
evolvbits.github.io

Settings → Deploy keys → Add deploy key

Title: site deploy
Key: conteúdo do evolvbits.pub
Marque: Allow write access

Salvar.

Essa chave agora só escreve nesse repo.

3 - Guardar a chave privada como secret no repo privado

No repo:

evolvbits / site

Settings → Secrets → Actions → New secret

Nome:

DEPLOY_SSH_KEY

Conteúdo: tudo do arquivo "evolvbits" (privado)

4 - Workflow do GitHub Actions (no repo site)

.github/workflows/deploy.yml

```yaml
name: Build and Deploy Jekyll

on:
  push:
    branches: [main]

jobs:
  build-deploy:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v4

      - name: Setup Ruby
        uses: ruby/setup-ruby@v1
        with:
          ruby-version: '3.3'
          bundler-cache: true

      - name: Build site
        run: bundle exec jekyll build

      - name: Setup SSH
        run: |
          mkdir -p ~/.ssh
          echo "${{ secrets.DEPLOY_SSH_KEY }}" > ~/.ssh/id_ed25519
          chmod 600 ~/.ssh/id_ed25519
          ssh-keyscan github.com >> ~/.ssh/known_hosts

      - name: Deploy to public repo
        run: |
          cd _site
          git init
          git config user.name "deploy-key"
          git config user.email "deploy@github"
          git add .
          git commit -m "Deploy site"
          git branch -M main
          git remote add origin git@github.com:evolvbits/evolvbits.github.io.git
          git push -f origin main

```

5 - Configurar Pages no repo público

Em evolvbits.github.io:

Settings → Pages

Branch: main
Folder: /

Resultado:

- Seu Jekyll fica 100% privado
- O público recebe só HTML estático
- Nenhum token
- Nenhum usuário envolvido
- Chave com permissão exclusiva de escrita naquele repo

Esse é o padrão usado em times de segurança, infra e empresas grandes.
