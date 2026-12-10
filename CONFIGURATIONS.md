# Configuração do site

Guia de configuração de **todo o site OrbitBits**: estrutura do projeto, dados
e textos (YAML), menus, produtos, versões, documentação, blog, instaladores,
imagens, estilos, scripts, redirecionamentos e comandos. Para cada informação,
indica o arquivo a editar e o que cada campo controla. O blog é apenas uma das
seções.

Regra geral: edite o conteúdo nos arquivos listados aqui. Não edite arquivos
gerados (`dist/`, `public/assets/css/`, `.astro/`), pois eles são recriados no
build.

## Mapa do projeto

| Caminho | O que controla |
|---|---|
| `src/data/` | Textos, menus, produtos, versões e configurações (YAML) |
| `src/content/posts/` | Posts do blog |
| `src/content/docs/<produto>/documentation/<versão>/` | Documentação versionada de cada produto |
| `src/content/legal/` | Páginas legais (termos, privacidade, licenças de uso etc.) |
| `src/content/licenses/` | Página de licença de cada produto |
| `src/content.config.ts` | Coleções de conteúdo e esquema dos cabeçalhos |
| `src/installers/<produto>/` | Scripts de instalação publicados em `/<produto>/` |
| `src/pages/` | Páginas que não vêm de Markdown (início, sobre, produtos, contato, 404, feeds) |
| `src/components/`, `src/layouts/` | Estrutura visual reutilizada |
| `src/styles/` | Sass, compilado para `/assets/css/styles.css` |
| `src/scripts/` | Scripts do navegador que recebem valores no build |
| `src/lib/` | Lógica de build (leitura dos dados, posts, scripts, licenças) |
| `src/integrations.mjs` | Redirecionamentos, `sitemap.xml` e publicação dos instaladores |
| `public/` | Arquivos publicados sem alteração (imagens, vídeos, `CNAME`, `robots.txt`) |
| `astro.config.mjs` | Configuração do Astro, do Markdown e do Starlight |
| `package.json` | Scripts (`dev`, `stop`, `check`, `build`, `verify`) |

## Dados gerais: `src/data/base.yml`

Valores usados em todo o site.

| Chave | Uso |
|---|---|
| `lang` | Idioma padrão (`en-US`) |
| `title.text` | Nome do site |
| `description` | Descrição padrão (SEO) |
| `email` | E-mail de contato exibido no site |
| `github.user`, `gitlab.user` | Usuário das organizações e os links de repositórios |
| `author` | Nome e site do autor |
| `gpg.fingerprint` | Fingerprint da chave pública usada nas páginas de produto (Smog e Tildr) |
| `csp.*` | Domínios permitidos pela política de segurança (CSP) do navegador. Ao adicionar um serviço externo, inclua o domínio no grupo adequado (`img-src`, `connect-src`, `frame-src` etc.), senão o navegador bloqueia |
| `google.fonts` | URL das fontes do Google |
| `google.site_verification` | Código de verificação do Google Search Console |
| `google.analytics.enable` e `id` | Liga o Google Analytics 4 e informa o ID (`G-...`) |
| `google.apps_script.app_web` | URL do formulário de contato (Google Apps Script). Só troque se mudar o endpoint |
| `google.recaptcha.pubkey` | Chave pública do reCAPTCHA (vazia por padrão) |
| `cloudflare.site_key` | Chave pública do Turnstile (Cloudflare). Quando preenchida, o site carrega a verificação anti-robô |
| `cookies.banner` | Título, texto e botões do aviso de cookies |
| `bootstrap.icons.css` | Origem da biblioteca de ícones `bi bi-*` |
| `brand.*` | Logos usadas em compartilhamentos e no tema claro/escuro |
| `socials.links` | Redes sociais exibidas no rodapé e nas páginas (`title`, `icon`, `url`) |

Não coloque senhas ou tokens em nenhum arquivo deste projeto; chaves públicas
são aceitas.

## Textos e páginas

| Arquivo | Conteúdo |
|---|---|
| `home.yml` | Página inicial: selo, título, subtítulo, botões (`cta_primary`, `cta_secondary`), pilares e a seção "Sobre" |
| `about.yml` | Página "Sobre": visão e atividades |
| `leadership.yml` | Página "Sobre", seção de liderança (`executives`) |
| `contact.yml` | Página de contato: título, texto, formulário (`enable`, campos e botão) e contato direto |
| `projects.yml` | Página de projetos (título, introdução, seções `about` e `argvus`) |
| `page.yml` | Textos das páginas `legal` (`enable`) e da página de erro 404 (imagem, título, botão) |
| `footer.yml` | Colunas e links do rodapé |
| `nav.yml` | Menus: `default` (menu principal), `products`, `contact` e um bloco por produto (`seedctl`, `smog`, `tildr`) |
| `blog.yml` | Textos da página do blog e da busca, tempo de leitura, posts relacionados e comentários |
| `maintenance.yml` | Página de manutenção: `enable`, título, subtítulo e exibição de redes sociais |
| `announcement.yml` | Faixa de anúncio exibida no site (veja a seção abaixo) |

### Anúncio (`announcement.yml`)

- `product.enabled`: liga ou desliga o anúncio.
- `product.key`, `product.version`: produto e versão anunciados.
- `eyebrow`: texto pequeno acima do título (`NEW PRODUCT` ou `NEW UPDATE`).
- `title`, `description`, `image`: conteúdo do anúncio.
- `url`: para onde o botão leva. `changelog.enable` e `changelog.url`: link
  opcional para o changelog (use só em atualizações de versão).

### Manutenção (`maintenance.yml`)

Com `enable: true`, o site passa a mostrar a página de manutenção no lugar do
conteúdo. Use para interrupções planejadas; depois volte para `false`.

## Produtos

Cada produto aparece em três lugares, controlados por arquivos diferentes:

| Arquivo | Controla |
|---|---|
| `src/data/catalog.yml` | Cartões na página inicial e no catálogo: `key`, `order`, `title`, `banner`, `logo`, `description`, `tags`, `carousel`, `published`, `stars` e `forks` |
| `src/data/products.yml` | Versões atuais (`versions`), versão de documentação fixada (`doc_versions`), destaques (`highlights`) e roteiro (`roadmap`) |
| `src/data/<produto>.yml` | Página do produto: `hero`, `cli`, `features`, `how_it_works`, `install`, `release_archive`, `footer` e demais seções (o Seedctl tem seções extras de segurança e moedas) |

### Publicar ou ocultar um produto

- `published: false` em `catalog.yml` oculta o produto do catálogo **e** remove
  sua documentação e instaladores do build. Use `published: true` para voltar.
- O item `key` precisa ser o mesmo nome da pasta do produto em
  `src/content/docs/` e em `src/installers/`.

### Versões

- `versions` (em `products.yml`) informa a versão exibida de cada produto.
- `doc_versions.<produto>.current` fixa a versão da documentação publicada. Sem
  essa chave, a versão mais alta da pasta de documentação vira a atual.

## Documentação

Estrutura: `src/content/docs/<produto>/documentation/<versão>/<página>.md`.

- Para criar uma versão nova, copie a pasta da versão mais recente para uma
  pasta com o novo número e ajuste `version` em todos os arquivos.
- `part` define a ordem da página e `section` o grupo da barra lateral.
- Versões publicadas são registros históricos; não reescreva as antigas.
- As URLs `/<produto>/documentation/` redirecionam para a versão atual.
- Variáveis aceitas nos Markdown: `{{ site_title }}`, `{{ email }}` e
  `{% include version name="tildr" %}`.

## Blog

Cada post é um arquivo `src/content/posts/AAAA-MM-DD-slug.md`.

- O slug da URL é o nome do arquivo sem a data (`2026-08-01-novo-release.md`
  vira `/blog/novo-release/`).
- Campos do cabeçalho: `title` (obrigatório), `description`, `date`
  (obrigatório, formato `AAAA-MM-DD HH:MM:SS -0300` ou `AAAA-MM-DD`), `banner`,
  `image`, `tags`, `author` (`name`, `avatar`, `description`, `socials`),
  `comments` (padrão `true`) e `published` (padrão `true`; `false` oculta o post
  sem apagá-lo).
- `banner` aceita o nome de um arquivo em `public/assets/images/blog/posts/`,
  um endereço completo (`https://...`) ou um caminho que começa com `/`.
- `author.avatar` segue a mesma regra, com a pasta
  `public/assets/images/blog/authors/`.
- Os posts antigos têm `layout: post` e `update_date`, campos do Jekyll. São
  ignorados e não causam erro.
- Comentários: giscus, configurado em `blog.yml`, em `post.comments.giscus`
  (`repo`, `repo_id`, `repo_category`, `category_id`). Os valores vêm de
  [giscus.app](https://giscus.app). Para um post sem comentários, use
  `comments: false`.

## Instaladores

- Os arquivos de `src/installers/<produto>/` são copiados sem alteração para
  `/<produto>/` no build (por exemplo `/tildr/linux.sh`).
- Para criar um instalador de outro sistema, adicione o arquivo na pasta do
  produto; o nome do arquivo vira a URL.
- Se o produto estiver oculto (`published: false`), a pasta não é publicada.

## Imagens e arquivos públicos

| Pasta | Conteúdo |
|---|---|
| `public/assets/images/blog/posts/` | Capas dos posts |
| `public/assets/images/blog/authors/` | Fotos dos autores |
| `public/assets/images/products/<produto>/` | Banners e imagens dos produtos |
| `public/assets/videos/` | Vídeos |
| `public/CNAME` | Domínio do site (`orbitbits.com`) |
| `public/robots.txt` | Regras para buscadores |

- No build, `tools/js/minify.mjs` recodifica JPG e PNG e gera `.webp` e `.avif`
  ao lado de cada imagem. Informe sempre o nome original.
- Caminhos iniciados por `/` são resolvidos a partir de `public/`.

## Estilos e scripts

- `src/styles/main.scss` é a entrada do Sass. Os arquivos em `abstracts/`,
  `base/`, `components/`, `includes/`, `layouts/` e `page/` são importados por
  ele. `npm run dev` recompila ao salvar.
- Os scripts em `src/scripts/` (`announcement.js`, `contact.js`, `giscus.js`,
  `disqus.js`, `doc.js`, `global.js`, `smog.js`, `sw.js`, `tildr.js`) recebem
  valores do build no lugar de marcadores como `__CONTACT_ENDPOINT__`. Os
  valores vêm de `src/lib/scripts.ts`, a partir dos arquivos YAML. Não coloque
  valores fixos nos scripts; altere o YAML.

## Redirecionamentos, sitemap e feeds

- `src/integrations.mjs` gera as páginas de redirecionamento e o
  `sitemap.xml`. Os redirecionamentos antigos (das URLs do Jekyll) estão
  mapeados ali.
- O feed do blog é gerado por `src/pages/feed.xml.ts`.
- A URL base do site fica em `astro.config.mjs`, em `site`
  (`https://orbitbits.com`). Mude só se o domínio mudar.

## Comandos

| Comando | Para que serve |
|---|---|
| `npm install` | Instala as dependências (na primeira vez) |
| `npm run dev` | Servidor de desenvolvimento em `http://localhost:4321` |
| `npm run stop` | Para o servidor de desenvolvimento |
| `npm run check` | Verificação de tipos e do conteúdo |
| `npm run build` | Gera a pasta `dist/` |
| `npm run verify` | Compara o build com um build anterior |

## Publicação

O workflow `.github/workflows/deploy.yml` roda a cada push na `main`. Antes de
enviar, rode `npm run check` e `npm run build`.

## Problemas comuns

- **Alteração não aparece:** pare o servidor (`npm run stop`) e rode `npm run
  dev` de novo. Para dados em `src/content/`, use `npx astro build --force`.
- **Post ou produto não aparece:** confira `published` e, para produtos, se o
  `key` é o mesmo nome da pasta.
- **Imagem ou ícone não aparece:** confira o nome do arquivo e a pasta. Para
  domínios externos, confira também a CSP em `base.yml`.
- **Erro de data em post:** use `AAAA-MM-DD HH:MM:SS -0300` ou `AAAA-MM-DD`.
- **Formulário de contato:** o endpoint fica em `base.yml`, em
  `google.apps_script.app_web`. Confira se o domínio está em `csp` e se
  `contact.yml` tem o formulário habilitado.
