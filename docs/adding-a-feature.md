# Adding a Feature — passo a passo

Use este doc como referência viva. Toda feature segue este caminho.

## 0. Antes de começar

- Leia `architecture.md`, `component-patterns.md`, `service-patterns.md`.
- Leia `CONTRIBUTING.md` (contrato de entrega).

## 1. Brainstorm

```
/superpowers:brainstorming
```

Refine a ideia em design. Output: design doc no chat ou em `docs/superpowers/specs/`.

## 2. Plano

```
/superpowers:writing-plans
```

Gera plano em `docs/superpowers/plans/YYYY-MM-DD-<feature>.md` com tasks bite-sized, TDD, código completo.

**Validar antes de executar:**

- Todo step tem código real (sem TBD)?
- Testes aparecem antes do código (TDD)?
- Há commit ao final de cada task?

## 3. Execução

```
/superpowers:executing-plans
```

OU manualmente, task por task, marcando `- [ ]` → `- [x]`.

## 4. Em cada task

Padrão TDD:

1. **Spec primeiro.** Cria `*.spec.ts` que falha.
2. **Roda para verificar falha.** `npm run test -- --include=<arquivo>`.
3. **Implementa o mínimo.** Faz spec passar.
4. **Roda para verificar passa.** Mesmo comando.
5. **Refatora se necessário.** Spec continua verde.
6. **Commit.** `git add` + `git commit -m "feat: ..."`.

## 5. Onde criar o que

| O que                  | Onde                                                     |
| ---------------------- | -------------------------------------------------------- |
| Tipo/model             | `core/<feature>.model.ts`                                |
| Service de domínio     | `core/<feature>.service.ts` + `.spec.ts`                 |
| Componente de feature  | `features/<feature>/<nome>.component.ts` + `.spec.ts`    |
| Primitivo reutilizável | `shared/<nome>.component.ts`                             |
| Rota                   | `app.routes.ts`                                          |
| Doc da feature         | Não precisa. Atualize `README.md` se mudou comando/rota. |

## 6. Antes de PR/commit final

```bash
npm run check
```

Deve passar lint, format, testes (incluindo os novos), build.

## 7. Mensagem de commit

```
feat: <verbo no imperativo + o quê>

- detalhe opcional
- detalhe opcional
```

Exemplo:

```
feat: add reading status to bookmarks

- Bookmark.status: 'to-read' | 'reading' | 'done'
- StatusToggleComponent in shared/
- BookmarkService.setStatus(id, status) with validation
```
