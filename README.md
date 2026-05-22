# Reading List — Workshop Base (Claude Code + Superpowers)

Projeto base do DOJO "Claude Code + Superpowers" (CI&T, 22/05/2026).

Lista de leitura pessoal. Adicionar, editar, deletar e organizar bookmarks por tag. **Propositadamente incompleto** — falta o que tornará a apresentação interessante. Veja `IDEAS.md`.

## Requisitos

- Node.js 20.11 ou superior
- npm 10+

## Setup

```bash
git clone https://github.com/<seu-user>/claude-code-dojo-reading-list.git
cd claude-code-dojo-reading-list
npm install
npm run dev
```

Abra http://localhost:4200.

## Comandos

| Comando                | O que faz                             |
| ---------------------- | ------------------------------------- |
| `npm run dev`          | Sobe servidor de dev em :4200         |
| `npm run build`        | Build de produção                     |
| `npm run test`         | Vitest single-run                     |
| `npm run test:ci`      | Vitest com coverage                   |
| `npm run lint`         | ESLint                                |
| `npm run format`       | Prettier (escreve)                    |
| `npm run format:check` | Prettier (só checa)                   |
| `npm run check`        | lint + format:check + test:ci + build |

## Estrutura

```
src/app/
├── core/        # model + services (BookmarkService, StorageService)
├── features/    # UI agrupada por feature (bookmarks/)
└── shared/      # primitivos reutilizáveis (TagBadge)
```

## Para o workshop

- Leia `CLAUDE.md` antes de pedir ao Claude Code pra implementar algo.
- Leia `CONTRIBUTING.md` para entender o padrão de entrega.
- Veja `IDEAS.md` para sementes de features pra brainstormar.
- Use `/superpowers:brainstorming`, `/superpowers:writing-plans` e `/superpowers:executing-plans` em sequência.

## Licença

MIT — veja `LICENSE`.
