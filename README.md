# Claude Code Skills Catalog

Catálogo local de skills do Claude Code — projeto base do workshop **Claude Code + Superpowers** (CI&T, 22/05/2026).

Cada skill no catálogo espelha o frontmatter real de um arquivo `SKILL.md`:

- `name` (kebab-case)
- `description` (one-liner)
- `content` (markdown body, opcional)
- `sourceUrl` (link pro repo, opcional)
- `tags` (categorias)

Persistência local via LocalStorage (sem backend).

## Setup

```bash
npm install
npm run dev      # http://localhost:4200
```

## Scripts

- `npm run dev` — Angular dev server
- `npm run build` — build de produção
- `npm run test` — Vitest single-run
- `npm run test:watch` — Vitest watch
- `npm run test:ci` — Vitest + coverage
- `npm run lint` / `lint:fix`
- `npm run format` / `format:check`
- `npm run check` — gate completo (lint + format + test:ci + build)

## Como contribuir (no workshop)

1. Escolha uma seed em `IDEAS.md`
2. Rode `/superpowers:brainstorming` pra refinar
3. Rode `/superpowers:writing-plans` pra gerar o plano
4. Rode `/superpowers:executing-plans` (ou subagent-driven) pra implementar
5. `npm run check` antes do commit
6. Veja `CONTRIBUTING.md` pra padrões

## Stack

Angular 21.2 · TypeScript 5.9 · Vitest · Tailwind v4 · LocalStorage

## Licença

MIT (ver `LICENSE`)
