# Next Apps

An [Nx](https://nx.dev/) monorepo for Next.js applications.

## Applications

| App                                    | Description                    | Link                              |
| -------------------------------------- | ------------------------------ | --------------------------------- |
| [`apilab-main`](apps/apilab-main)      | Personal portfolio website     | [apilab.ru](https://apilab.ru/)   |

See the app's [README](apps/apilab-main/README.md) for setup, build and deployment
details.

## Tech stack

- [Next.js](https://nextjs.org/) 16;
- [React](https://react.dev/) 19;
- [TypeScript](https://www.typescriptlang.org/);
- [Nx](https://nx.dev/) 23;
- SCSS;
- Jest and ESLint.

## Quick start

Requires Node.js 22 and npm 10.9.8.

```bash
npm ci
npx nx dev apilab-main
```

Open the workspace dependency graph:

```bash
npx nx graph
```
