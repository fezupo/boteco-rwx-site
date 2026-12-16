# Boteco RWX Site

Casa digital pública do Boteco RWX.

## Stack

- Astro
- TypeScript
- HTML semântico
- CSS moderno
- JavaScript somente quando houver interação real

## Filosofia

> **Magia é permitida. Desperdício não.**

O projeto segue a filosofia Carmack: simplicidade, modularidade, performance medida, código legível e complexidade somente quando houver necessidade real.

## Desenvolvimento

```bash
npm install
npm run dev
```

Validação local:

```bash
npm run check
npm run build
npm run budget
```

Preview do build:

```bash
npm run preview
```

## Asset visual principal

O cenário do Boteco fica em `public/assets/boteco-rwx-background.webp` (1672x941, gerado do `Plano_Fundo_Boteco_RWX.png`). O PNG original não deve ser servido direto.

## Fluxo

- `main` é o site. Cada push na `main` valida (Astro check, build e performance budget) e publica no GitHub Pages pelo workflow `Publica o site` (`.github/workflows/deploy.yml`).
- Pull requests para a `main` passam pela mesma validação, sem publicar.
- O branch `dev/vertical-slice-v1` fica guardado como histórico do primeiro protótipo.

## Conteúdo e motor

O site é uma página só (`src/pages/index.astro`), com as seções Agenda, Cortes, A Mesa e Números. O conteúdo editável mora em `src/conteudo/` e aparece no painel do **Pages CMS** (`.pages.yml`). Detalhes, inclusive a próxima live automática, em `docs/CONTENT_GUIDE.md`.

O visual mora em `src/styles/site.css` e `src/layouts/BaseLayout.astro`. Mudar o conteúdo não mexe no visual, e vice-versa.

As páginas do esqueleto antigo (`/lives`, `/agenda`, `/cortes`, `/mesa`, `/sobre`) redirecionam para as seções da página única (`public/_redirects`, Cloudflare).

## Hospedagem

`astro.config.mjs` aceita `SITE_BASE` e `SITE_URL` por variável de ambiente. Sem elas, o build do GitHub Pages usa `/boteco-rwx-site/` e o local usa a raiz. Para hospedar na raiz de outro domínio (Cloudflare Pages, por exemplo), basta `SITE_BASE=/`.

## Documentação

- `docs/LANDMARK_00.md`: baseline inicial
- `docs/PROJECT_STATUS.md`: checkpoint vivo
- `docs/CONTENT_GUIDE.md`: conteúdo, painel de edição e próxima live automática
