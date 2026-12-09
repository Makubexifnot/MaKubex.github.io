# Dêivene T. | Makubex — Portfólio e blog

Código-fonte do portfólio profissional de **Dêivene T. (Makubex)**, com catálogo de certificações, relatos de experiência e guias metodológicos sobre segurança da informação.

A página principal e a interface padrão são em **inglês**, com opções de navegação em **português** e **espanhol**. Este README documenta a manutenção do projeto em português.

**Endereço definido na configuração:** [makubexifnot.github.io/MaKubex.github.io/](https://makubexifnot.github.io/MaKubex.github.io/). O endereço deriva de [`_config.yml`](_config.yml); a disponibilidade da publicação deve ser conferida no ambiente de hospedagem.

## Funcionalidades

- Portfólio com apresentação, áreas de atuação e links profissionais.
- Catálogo de certificações com pesquisa, filtros por área, dificuldade e status, ordenação e contagem de resultados.
- Páginas de experiências, metodologias e apresentação pessoal com componentes visuais compartilhados.
- Interface localizada em inglês, português e espanhol.
- Tema claro/escuro com preferência persistida no navegador.
- Menu responsivo, navegação por teclado e link para o conteúdo principal.
- Layout de artigos com sumário gerado a partir dos títulos e suporte a tabelas em telas menores.
- Conteúdo editorial em Markdown, separado dos layouts e dos dados de interface.

## Tecnologias e dependências

| Tecnologia ou dependência | Papel | Declaração |
| --- | --- | --- |
| Ruby / Bundler / Jekyll | Ambiente de geração do site estático | [Gemfile](Gemfile) |
| `github-pages` | Conjunto de dependências do ecossistema GitHub Pages | Versão não fixada no Gemfile |
| Minimal Mistakes | Tema remoto e recursos de apresentação | `mmistakes/minimal-mistakes@4.28.1` em [_config.yml](_config.yml) |
| `jekyll-include-cache` | Cache de includes | Gemfile e configuração de plugins |
| `jekyll-sitemap` | Geração de sitemap | Configuração de plugins |
| `jekyll-seo-tag` | Metadados de SEO | Configuração e layouts |
| HTML / Liquid | Layouts e composição de páginas | `_layouts/`, `_includes/`, `_pages/` |
| CSS / SCSS | Estilos do portfólio e recursos do tema | `assets/css/` |
| JavaScript | Interações no navegador | `assets/js/` |
| Markdown, YAML e JSON | Artigos, configuração, catálogo e traduções | `_posts/`, `_pages/`, `_data/` |

O repositório não declara uma versão mínima de Ruby e não possui `Gemfile.lock` versionado. Os comandos de desenvolvimento abaixo representam o fluxo esperado com o Gemfile existente; instalação, build e pré-visualização não foram executados na revisão desta documentação.

## Modo de uso

Para consultar o portfólio, use o endereço configurado no início deste README. Para editar o projeto, prepare uma cópia local com os [pré-requisitos e dependências](#tecnologias-e-dependências) e siga o fluxo abaixo.

Após abrir a pré-visualização, altere os arquivos-fonte indicados em [Manutenção do conteúdo](#manutenção-do-conteúdo) e confira a página correspondente no navegador. Os comandos abaixo documentam o fluxo esperado; sua execução não foi testada nesta revisão.

### Desenvolvimento local

Pré-requisitos: Git, Ruby e Bundler compatíveis com as dependências resolvidas pelo Gemfile.

Na raiz de uma cópia local do repositório:

```sh
bundle install
bundle exec jekyll serve
```

Abra a URL indicada pelo Jekyll. Com o `baseurl` atual, o caminho do projeto é `/MaKubex.github.io/`.

Para gerar os arquivos estáticos sem iniciar o servidor:

```sh
bundle exec jekyll build
```

A instalação resolve dependências e pode criar um `Gemfile.lock` local. O conteúdo gerado pelo Jekyll é resultado do build; as edições editoriais devem ser feitas nos arquivos-fonte descritos abaixo.

## Estrutura do repositório

| Caminho | Responsabilidade |
| --- | --- |
| [index.html](index.html) | Página principal em inglês e mapeamento de suas traduções |
| [_config.yml](_config.yml) | URL, baseurl, tema, plugins e valores padrão de páginas e posts |
| [_data/certifications.json](_data/certifications.json) | Registros do catálogo de certificações |
| [_data/portfolio_i18n.json](_data/portfolio_i18n.json) | Textos de interface, rótulos e rotas nos três idiomas |
| [_data/portfolio_collections.json](_data/portfolio_collections.json) | Índices de experiências e metodologias, com títulos e resumos localizados |
| [_data/navigation.yml](_data/navigation.yml) | Configuração de navegação do tema |
| [_layouts/portfolio.html](_layouts/portfolio.html) | Estrutura comum do portfólio e carregamento de CSS/JavaScript |
| [_layouts/portfolio-article.html](_layouts/portfolio-article.html) | Apresentação dos artigos, metadados, sumário e navegação de leitura |
| [_includes/](_includes/) | Cabeçalho, rodapé, cards e blocos reutilizáveis de cada seção |
| [_pages/](_pages/) | Páginas permanentes, versões localizadas e guias metodológicos |
| [_posts/](_posts/) | Artigos publicados no formato de posts do Jekyll |
| [_drafts/](_drafts/) | Rascunhos editoriais |
| [assets/css/portfolio.css](assets/css/portfolio.css) | Estilo principal do portfólio, componentes e adaptações de largura |
| [assets/js/portfolio.js](assets/js/portfolio.js) | Tema, menu, sumário, tabelas e filtros do catálogo |
| [assets/images/profile-soul-society.webp](assets/images/profile-soul-society.webp) | Arte de perfil utilizada nos elementos de identidade e favicon |
| [assets/js/theme-toggle.js](assets/js/theme-toggle.js), [_includes/head/custom.html](_includes/head/custom.html) | Recursos de tema usados pelo cabeçalho customizado do tema original |

## Manutenção do conteúdo

### Certificações

Edite [`_data/certifications.json`](_data/certifications.json). O catálogo é renderizado por [`portfolio-certifications.html`](_includes/portfolio-certifications.html) e [`certification-card.html`](_includes/certification-card.html).

Ao adicionar ou atualizar um registro, mantenha estes grupos de campos consistentes:

| Grupo | Campos usados |
| --- | --- |
| Identificação | `id`, `code`, `name`, `provider`, `token`, `provider_key` |
| Classificação e exibição | `area`, `difficulty`, `status`, `featured` |
| Links | `story_url` e `official_url` |
| Texto localizado | `focus_i18n` e `difficulty_note_i18n`, com chaves `en`, `pt` e `es` |

Use um `id` único. Os registros atuais utilizam os status `completed` e `progress`; seus rótulos vêm do arquivo de tradução. A dificuldade é apresentada em uma escala de 1 a 5. Novas categorias precisam de rótulos correspondentes em `portfolio_i18n.json`.

Quando houver relato, mantenha `story_url` alinhada ao permalink do artigo. O card identifica esses relatos como conteúdo em português. O campo `featured` controla o destaque de certificações nas seções que o utilizam.

### Relatos de experiência e posts

Crie ou edite arquivos em [`_posts/`](_posts/), seguindo a convenção `AAAA-MM-DD-titulo.md` e o front matter dos artigos existentes. Para um conteúdo novo, revise especialmente título, descrição/resumo, permalink, categoria e idioma.

Os índices de experiências usam [`_data/portfolio_collections.json`](_data/portfolio_collections.json). Ao publicar um relato que deve aparecer nessa coleção, atualize também sua entrada em `stories`, incluindo a URL e os títulos/resumos nos três idiomas.

[`_drafts/`](_drafts/) contém rascunhos separados dos posts. Verifique o status editorial antes de mover um rascunho para a coleção publicada.

### Metodologias e páginas permanentes

Os guias estão nos arquivos `_pages/methodology-*.md`. O índice de metodologias é definido por `methods` em [`portfolio_collections.json`](_data/portfolio_collections.json).

As páginas de portfólio, certificações, experiências, metodologias e apresentação pessoal utilizam wrappers em `_pages/` e componentes compartilhados em `_includes/`. Para alterar o visual de uma seção, revise o include correspondente e o CSS principal; para alterar apenas o texto, priorize o arquivo de dados ou conteúdo que fornece esse texto.

## Idiomas e rotas

| Idioma | Entrada principal | Chave de tradução |
| --- | --- | --- |
| Inglês — padrão | [index.html](index.html), rota `/` | `en` |
| Português | [_pages/portfolio-pt.html](_pages/portfolio-pt.html), rota `/pt/` | `pt` |
| Espanhol | [_pages/portfolio-es.html](_pages/portfolio-es.html), rota `/es/` | `es` |

Os textos de interface e as rotas estão em [`_data/portfolio_i18n.json`](_data/portfolio_i18n.json). Os wrappers de páginas declaram `language`, `lang` e o mapa `translations` no front matter. O seletor de idioma do [cabeçalho](_includes/portfolio-header.html) usa esse mapa e, quando necessário, as rotas da coleção.

Ao editar a interface:

1. Preserve a entrada padrão em inglês.
2. Atualize as chaves equivalentes em `en`, `pt` e `es`.
3. Confira os permalinks e o mapa de traduções das páginas afetadas.
4. Revise os textos localizados nos dados de certificações e coleções.

A navegação trilíngue e os resumos localizados coexistem com artigos predominantemente em português. O [layout de artigo](_layouts/portfolio-article.html) declara `pt-BR` para seu conteúdo; a tradução completa de um artigo exige conteúdo correspondente e revisão desse metadado.

## Temas e comportamento no navegador

O layout próprio do portfólio carrega `assets/css/portfolio.css` e `assets/js/portfolio.js`. O tema inicial é escuro; uma preferência explícita por modo claro pode ser recuperada do `localStorage`, pela chave `makubex-color-mode`.

O JavaScript também controla o menu em telas menores, os filtros do catálogo e o sumário dos artigos. Os estilos incluem adaptações para diferentes larguras de tela. Os arquivos `theme-toggle.js`, `custom.css` e `dark.scss` dão suporte ao cabeçalho customizado do tema original e devem ser considerados ao revisar esses layouts.

## Publicação e configuração de URLs

Os valores versionados em [`_config.yml`](_config.yml) são:

```yaml
url: "https://Makubexifnot.github.io"
baseurl: "/MaKubex.github.io"
repository: "Makubexifnot/MaKubex.github.io"
```

Os templates usam filtros como `relative_url` e `absolute_url` para compor caminhos. Uma mudança de nome do repositório, domínio ou estratégia de hospedagem deve ser acompanhada pela revisão desses valores e dos links resultantes.

A origem efetiva da publicação — branch/pasta ou workflow — depende das configurações de GitHub Pages do repositório. Este README não afirma que um novo build ou deploy foi validado.

## Verificação de alterações

Antes de publicar uma mudança, confira o build, a navegação dos três idiomas, os filtros de certificações, o tema e a leitura dos artigos em mais de uma largura de tela. Verifique também os links de relatos e das páginas oficiais das certificações.

## Créditos e licença

O projeto utiliza o tema [Minimal Mistakes](https://github.com/mmistakes/minimal-mistakes) e componentes do ecossistema Jekyll/GitHub Pages. A autoria e as licenças desses componentes permanecem vinculadas aos respectivos projetos.

Este repositório ainda não inclui um arquivo de licença próprio. A documentação não concede uma licença adicional sobre os textos, a arte de perfil ou outros materiais do portfólio.

