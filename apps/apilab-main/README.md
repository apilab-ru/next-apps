# apilab.ru

Personal portfolio website of Frontend Developer, built with Next.js.

Production: https://apilab.ru/ (Russian) and https://apilab.ru/en (English).

## Solutions used:

- **Static export (SSG)** — the whole site is prebuilt to plain HTML/CSS/JS and
  deployed over FTP, so no Node.js server is needed in production;
- **Server components first** — sections are React Server Components rendered at
  build time; only interactive parts (menu, toggles, tooltips, project modal,
  scroll sync) are small client components. Server-rendered content is passed
  into them as `children` / props, so text and markup stay out of the JS bundle;
- **Custom lightweight i18n** — per-section `translations.json` files (ru / en)
  resolved on the server, so the client bundle contains no translation files.
  Each language is its own prerendered route, and the language switcher uses
  client-side navigation (`router.push`), so it doesn't reload the page and
  keeps the current section and open project. Expanded Skills / Experience /
  Projects lists are stored in a provider in the shared root layout, so they
  stay open after switching language;
- **Scroll-to-hash sync** — the URL hash follows the section currently in view
  (`requestAnimationFrame` + `history.replaceState`), so links to sections stay
  shareable;
- **Component-scoped styling** — SCSS per section, an IcoMoon icon font, and SVG
  icons imported as React components through SVGR.

## Tech stack

- [Next.js](https://nextjs.org/) 16 (App Router, static export);
- [React](https://react.dev/) 19;
- [TypeScript](https://www.typescriptlang.org/);
- SCSS modules and global CSS;
- [Radix UI Tooltip](https://www.radix-ui.com/primitives/docs/components/tooltip);
- SVG imports via `@svgr/webpack` (configured for Turbopack);
- Jest + Testing Library, ESLint.

## Project structure

```text
apps/apilab-main/
  public/                static files and images
  specs/                 Jest tests
  src/
    app/                 App Router: root layout, pages, fonts, global styles
      page.tsx           Russian version (/)
      en/page.tsx        English version (/en)
      home-page.tsx      shared page composition
    sections/            site sections (intro, about, skills, experience,
                         portfolio, menu, footer, scroll-hash-sync)
    i18n/                server-side translation helper (ru / en)
    hooks/               shared React hooks
    helpers/             date, duration and pluralization helpers
    assets/fonts/        icon font (IcoMoon)
  next.config.js         Next.js config (static export toggle, SVGR)
```

## Internationalization

The site supports two languages: Russian (default, `/`) and English (`/en`).

Translations live next to each section in a `translations.json` file, where every
leaf contains both languages:

```json
{ "title": { "ru": "Обо мне", "en": "About me" } }
```

Server components resolve them with `getTranslator(messages, language)` from
`src/i18n/i18n.ts`, which returns `t(key, variables?)`, `list(path)` and
`has(key)`. Client components don't translate anything themselves: they get
ready-made strings as props from their server parent.

`/` and `/en` are separate static pages that pass `language` down from
`src/app/page.tsx` and `src/app/en/page.tsx`.

## Skill icons

Each skill icon is a separate local SVG in `public/img/skills/`, imported as a
React component via SVGR (no runtime CDN, no icon library dependency). Icons use
`currentColor`; brand colours are set in `src/sections/skills/skills.scss`.

- Brand logos — [Simple Icons](https://simpleicons.org/) 16.39.0 (CC0 1.0);
  the logos themselves remain trademarks of their owners;
- Playwright — [Devicon](https://devicon.dev/) 2.18.0, `plain` variant (MIT);
- Concepts without an official logo (Microfrontends, SSR / SSG, WebSocket,
  Long Polling) — [Lucide](https://lucide.dev/) 1.85.0 (ISC).

Brand colours that are too dark for the dark background (Nx, Next.js, Sentry,
WebRTC) use `var(--color-text-primary)` instead, to keep at least 3:1 contrast.

## Requirements

- Node.js 22.23.2 (CI uses Node.js 22);
- npm 10.9.8 for installing dependencies and updating the lock file.

Use the same npm version locally and in CI: npm 11.19.0 strips optional peer
dependencies of Rspack / Module Federation from the lock file, which npm 10 then
requires during `npm ci`. Change dependencies with npm 10.9.8 and verify the result
with `npm ci` before committing.

## Getting started

Run all commands from the repository root.

Install dependencies:

```bash
npm ci
```

Start the development server:

```bash
npx nx dev apilab-main
```

The site will be available at [http://localhost:3000](http://localhost:3000). The
English version is at `/en`.

## Lint, test and build

```bash
# ESLint
npx nx lint apilab-main

# Unit tests
npx nx test apilab-main

# Production build
npm run build:apilab-main

# Serve the production build
npx nx start apilab-main
```

## Static export

To build a fully static version of the site:

```bash
npm run build:apilab-main:ssg
```

The script `tools/build-apilab-main-ssg.mjs` runs `next build` with
`APILAB_STATIC_EXPORT=true`, which switches Next.js to `output: 'export'` and
disables image optimization. The output is written to `apps/apilab-main/out` and
can be hosted on GitHub Pages or any other static hosting.

## Deployment

The workflow `.github/workflows/deploy-apilab-main.yml` builds the static export,
stores it as a GitHub Actions artifact and uploads it to the server over FTP. It runs
on pushes to `master` that touch `apilab-main` (or shared workspace config), and can
also be started manually via `workflow_dispatch`.

Create a GitHub Environment named `production` with the following secrets:

- `FTP_SERVER` — FTP server IP address;
- `FTP_USERNAME` — FTP login;
- `FTP_PASSWORD` — FTP password;
- `FTP_TARGET_DIR` — site directory on the FTP server.

The deployment uploads files only into `FTP_TARGET_DIR`: it creates and overwrites
files from the fresh build but never deletes files or directories on the server.
Neighbouring domains and subdomains are therefore left untouched, while site files
with matching names are updated.

## Nx

List available tasks for the app:

```bash
npx nx show project apilab-main
```
