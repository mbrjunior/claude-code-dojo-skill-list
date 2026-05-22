# CLAUDE.md — Instruções pro Claude Code

Este projeto é o **catálogo de skills do Claude Code** usado no workshop CI&T (2026-05-22). Cada item é uma "skill" (espelha frontmatter `SKILL.md` real: `name`, `description`, `content`, `tags`, `sourceUrl` opcional).

## Stack

- Angular 21.2 (standalone components + signals + control flow `@if`/`@for`)
- TypeScript 5.9 (strict)
- Tailwind v4 (PostCSS)
- Vitest nativo (via `@angular/build:unit-test`)
- LocalStorage (sem backend)

## Padrões obrigatórios

- **Standalone components apenas** — sem NgModules
- **Signals + computed** pra estado reativo — não usar RxJS exceto em casos específicos
- **input.required<T>() / output<T>()** ao invés de `@Input/@Output`
- **Path alias `@app/*`** pra qualquer import dentro de `src/app/`
- **Testes em Vitest** seguindo `docs/testing-guide.md`
- **Dialogs** via `<dialog>` nativo, controlados por signal
- **Filtros** via `computed()` sobre signals do service

## Quality contract (não-negociável)

- `npm run check` precisa passar antes de qualquer commit final
- Coverage ≥ 84% statements, 100% em `core/`
- Cada feature nova adiciona testes (ver `CONTRIBUTING.md`)
- Lint zero erros, format aplicado

## Antes de criar componente novo

1. Ler `docs/component-patterns.md` e seguir o template
2. Verificar se já existe em `shared/` (TagChip, AppHeader, EmptyState, Dialog)
3. Criar `*.spec.ts` no mesmo passo
4. Rodar `npm run test -- --include "<arquivo>"` antes de seguir

## Estrutura

- `src/app/core/` — model, services, storage (puros, sem DOM)
- `src/app/features/skills/` — telas e fluxos do catálogo
- `src/app/shared/` — componentes reutilizáveis (TagChip, AppHeader, Dialog, EmptyState)

## Onde olhar primeiro

- `docs/architecture.md` — overview
- `docs/service-patterns.md` — SkillService como referência
- `docs/component-patterns.md` — Dialog signal-based + Filter computed
- `docs/testing-guide.md` — padrão de specs
- `docs/adding-a-feature.md` — passo-a-passo pra adicionar feature nova
- `IDEAS.md` — sementes pra brainstormar
