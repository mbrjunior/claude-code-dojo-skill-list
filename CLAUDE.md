# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

> Reading List Workshop — orientação para o Claude Code (e outros agentes) quando trabalham neste projeto.

## Stack

- Angular 21.2.x (standalone, signals, control flow)
- TypeScript 5.9, strict mode
- Tailwind v4 via PostCSS
- Vitest nativo via `@angular/build:unit-test` builder (executado por `npm run test`)
- LocalStorage para persistência (sem backend)
- ESLint flat config (`eslint.config.mjs`) + Prettier

## Comandos

| Quando              | Comando                                         |
| ------------------- | ----------------------------------------------- |
| Desenvolver         | `npm run dev`                                   |
| Build               | `npm run build`                                 |
| Testes (single-run) | `npm run test`                                  |
| Testes + coverage   | `npm run test:ci`                               |
| Um spec específico  | `npm run test -- --include=src/path/to.spec.ts` |
| Lint                | `npm run lint`                                  |
| Formatar            | `npm run format`                                |
| **Tudo de uma vez** | `npm run check`                                 |

## Convenções (não-negociáveis)

- **Standalone components.** Nada de NgModule.
- **Signals para estado.** `signal()`, `computed()`. Para persistir em side-effects síncronos prefira chamada explícita (`this.persist()`) em vez de `effect()` (effects rodam em microtask e quebram testes síncronos).
- **Control flow nativo.** `@if` / `@for` / `@switch`. Não usar `*ngIf` / `*ngFor`.
- **Injeção funcional.** `inject(Service)`, não constructor DI.
- **Inputs/outputs com signal API.** `input.required<T>()`, `output<T>()`. Não usar decorators `@Input/@Output`.
- **Não nomeie outputs com nomes de eventos DOM nativos** (`cancel`, `click`, `select`). Use `cancelled`, `clicked`, `selected`. ESLint via `@angular-eslint/no-output-native` impede.
- **Prefixo de selector `app`.** Componente = elemento kebab-case (`app-bookmark-card`). Diretiva = atributo camelCase (`appHighlight`). ESLint força.
- **Testes rodam em `jsdom`** (não Node). APIs `window`/`document`/`localStorage` existem; APIs Node (`fs`, `process.stdin`, etc.) não.
- **Formulários:** prefira native bindings `[value]="signal()" (input)="signal.set(...)"` em vez de `[(ngModel)]`. ngModel + signals atualiza assíncrono e complica testes síncronos.
- **Path alias.** `@app/*` → `src/app/*`. Use em imports cross-folder.
- **Sem libs de state externas** (NgRx/NGXS). Sem libs de UI (Material/PrimeNG) sem brainstorm.
- **Sem imports `from 'vitest'`** — globals estão configurados.

## Estrutura

```
src/app/
├── core/        # Bookmark model, BookmarkService, StorageService
├── features/    # UI por domínio. Cada feature: list/form/card/etc
│   └── bookmarks/
└── shared/      # Componentes reutilizáveis (TagBadge, etc.)
```

Onde criar coisa nova:

- **Service de domínio** → `core/`
- **Componente de feature** → `features/<feature>/`
- **Primitivo reutilizável (botão, badge, dialog)** → `shared/`

## Contrato de qualidade (lê isto antes de propor implementação)

Toda feature **exige**:

1. Plano gerado via `/superpowers:writing-plans` antes de codar.
2. Testes (Vitest):
   - Lógica em service → spec de service obrigatório.
   - Componente novo → spec do componente cobrindo render + 1 interação.
   - Persistência → spec valida que LocalStorage muda.
3. `npm run check` passando antes de considerar feature pronta.
4. README atualizado se a feature adicionou comando ou rota nova.

Se um plano de feature **não tem** steps de teste, ele está incompleto. Acrescente.

## Documentação interna

Antes de gerar plano ou código, ler:

- `docs/architecture.md` — visão geral
- `docs/component-patterns.md` — padrões de componente
- `docs/service-patterns.md` — padrões de service
- `docs/testing-guide.md` — como testar
- `docs/styling.md` — Tailwind no projeto
- `docs/adding-a-feature.md` — passo a passo
- `CONTRIBUTING.md` — contrato de entrega
- `IDEAS.md` — sementes de features pendentes (use como ponto de partida em `brainstorming`)

## Workflow esperado para feature nova

1. `/superpowers:brainstorming` — refina ideia em design
2. `/superpowers:writing-plans` — gera plano detalhado em `docs/superpowers/plans/`
3. `/superpowers:executing-plans` — executa o plano com TDD e commits frequentes
4. `npm run check` antes de PR
