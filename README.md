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

A Home espera o cenário oficial do Boteco em:

```text
public/assets/boteco-rwx-background.webp
```

O derivado recomendado é 1440x810 em WebP, aproximadamente 151 KB. O PNG original das transmissões não deve ser servido diretamente na Home.

## Fluxo

- `main` é o site. Cada push na `main` valida (Astro check, build e performance budget) e publica no GitHub Pages pelo workflow `Publica o site` (`.github/workflows/deploy.yml`).
- Pull requests para a `main` passam pela mesma validação, sem publicar.
- O branch `dev/vertical-slice-v1` fica guardado como histórico do primeiro protótipo.

## Conteúdo e motor

O conteúdo editável mora em `src/conteudo/`, em arquivos JSON simples:

| Arquivo | O que tem |
| --- | --- |
| `live-destaque.json` | A live em destaque (Hero, Lives, Agenda) |
| `bancada.json` | Quem senta à mesa: nome, papel, iniciais e avatar |
| `assuntos.json` | Os assuntos da casa |

Esses arquivos também são editáveis pelo painel do **Pages CMS** (https://app.pagescms.org), configurado em `.pages.yml`. Cada "Salvar" no painel vira um commit na `main`, e o site se republica sozinho.

O resto (`src/components`, `src/layouts`, `src/styles`) é o motor e a identidade visual. Mudar o conteúdo não mexe no visual, e vice-versa.

## Hospedagem

`astro.config.mjs` aceita `SITE_BASE` e `SITE_URL` por variável de ambiente. Sem elas, o build do GitHub Pages usa `/boteco-rwx-site/` e o local usa a raiz. Para hospedar na raiz de outro domínio (Cloudflare Pages, por exemplo), basta `SITE_BASE=/`.

## Documentação

- `docs/LANDMARK_00.md`: baseline inicial
- `docs/PROJECT_STATUS.md`: checkpoint vivo
- `docs/CONTENT_GUIDE.md`: manutenção simples de conteúdo
