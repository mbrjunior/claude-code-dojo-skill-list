# Contributing — padrão de entrega

Este projeto é base de workshop. O ponto pedagógico é **demonstrar o ciclo de qualidade**: brainstorm → plan → test → code → review. Toda feature segue o mesmo padrão.

## O contrato

Uma feature está pronta quando:

1. **Plano existe.** Gerado via `/superpowers:writing-plans`, versionado em `docs/superpowers/plans/`.
2. **Testes existem.** Conforme o tipo de feature (ver tabela abaixo).
3. **`npm run check` passa.** Lint, format, testes, build.
4. **README atualizado** se a feature adicionou comando ou rota.
5. **Commit limpo** com mensagem conventional: `feat: ...`, `test: ...`, `fix: ...`.

## Que testes para cada tipo de feature

| Tipo de feature         | Testes mínimos                                                  |
| ----------------------- | --------------------------------------------------------------- |
| Lógica nova em service  | Spec do service: caminho feliz + 1 caminho de erro              |
| Componente novo         | Spec do componente: render + 1 interação (click, input, submit) |
| Mudança em persistência | Spec valida que LocalStorage muda como esperado                 |
| Pura função utilitária  | Spec da função com casos relevantes                             |
| Mudança de rota         | Pelo menos um teste de navegação ou de routing config           |

## Boa feature pronta vs. mal-entregue

**Boa:** Plano em `docs/superpowers/plans/2026-05-22-reading-status.md`. Service `bookmark.service.ts` tem novo método `setStatus()` testado (transição válida + transição inválida). Componente `StatusToggleComponent` tem spec cobrindo render + click. `npm run check` passa.

**Mal-entregue:** Plano improvisado no terminal sem versionar. Status implementado mas só "testado manualmente". Spec antiga `bookmark.service.spec.ts` quebrou e o autor não percebeu. PR aberto sem rodar `npm run check`.

## Como invocar o ciclo

```bash
# 1. Brainstorm (refina ideia em design)
/superpowers:brainstorming

# 2. Writing plans (gera plano detalhado)
/superpowers:writing-plans

# 3. Executing plans (executa plano com TDD)
/superpowers:executing-plans
```

## Commits

Conventional commits (leve):

- `feat: add reading status to bookmarks`
- `test: cover status transitions`
- `fix: handle invalid url in form`
- `docs: update IDEAS.md`
- `chore: bump tailwind`
- `refactor: extract status logic to pure fn`

Sem `BREAKING CHANGE`, sem `scope` obrigatório.

## Antes de abrir PR

```bash
npm run check
```

Se passar, abre o PR. Se não passar, conserta antes.

## Para mais detalhes técnicos

Veja a pasta `docs/`:

- `architecture.md` — fluxo de dados e decisões
- `component-patterns.md` — como escrever componente novo
- `service-patterns.md` — como escrever service novo
- `testing-guide.md` — exemplos de spec
- `styling.md` — Tailwind e paleta
- `adding-a-feature.md` — passo a passo
