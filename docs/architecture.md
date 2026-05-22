# Architecture

## Visão geral

Single-page Angular app. Estado em memória via signals. Persistência transparente em LocalStorage.

## Camadas

```
LocalStorage
    ↑↓
StorageService          (core/) — wrapper fino sobre localStorage
    ↑↓
BookmarkService         (core/) — signal<Bookmark[]> + add/update/remove + persist explícito
    ↑
Components              (features/) — leem signals, emitem ações
```

## Decisões

- **Signals em vez de NgRx.** App tem 1 entidade. NgRx seria overkill.
- **LocalStorage em vez de backend.** Workshop não pode depender de rede.
- **Persistência via chamada explícita `persist()`, não `effect()`.** Effects rodam em microtask — não dá pra testar sincronamente que `localStorage` mudou após `service.add()`. Chamada explícita é síncrona e mais legível pra workshop.
- **Sem auth.** Usuário único é suficiente.
- **Sem SSR.** Roda no browser direto.
- **Sem i18n.** Texto pt-BR direto no template.

## Fluxo de uma ação típica (adicionar bookmark)

1. Usuário clica "Adicionar" no `BookmarkListComponent`.
2. `BookmarkListComponent` mostra `BookmarkFormComponent`.
3. Usuário preenche, submete. `BookmarkFormComponent.save` emite `BookmarkInput`.
4. `BookmarkListComponent.handleSave()` chama `BookmarkService.add()`.
5. `BookmarkService` atualiza seu `signal<Bookmark[]>` e chama `this.persist()` que escreve em LocalStorage via `StorageService`.
6. `computed()` `bookmarks` re-emite ordenado. View se re-renderiza.

## Onde NÃO colocar lógica

- **Componente template** não deve ter cálculo de filtro/sort/agregação. Use `computed()` no service ou no componente .ts.
- **Service** não deve manipular DOM nem injetar `ElementRef`.
- **`localStorage`** acessado direto fora de `StorageService`. Sempre via service.
