# Service Patterns

## Quando usar

- Lógica de domínio que será consumida por mais de um componente.
- Acesso a recurso externo (LocalStorage, futura API).
- Estado global ou semi-global.

## Padrão

```ts
import { Injectable, computed, inject, signal } from '@angular/core';
import { StorageService } from './storage.service';

const STORAGE_KEY = 'foo';

@Injectable({ providedIn: 'root' })
export class FooService {
  private readonly storage = inject(StorageService);
  private readonly state = signal<Foo[]>(this.load());

  // expor leitura via computed (read-only do ponto de vista do consumidor)
  readonly items = computed(() => [...this.state()]);

  add(input: FooInput): Foo {
    const created: Foo = { id: crypto.randomUUID(), ...input };
    this.state.update((list) => [...list, created]);
    this.persist();
    return created;
  }

  remove(id: string): void {
    this.state.update((list) => list.filter((x) => x.id !== id));
    this.persist();
  }

  private load(): Foo[] {
    return this.storage.read<Foo[]>(STORAGE_KEY) ?? [];
  }

  private persist(): void {
    this.storage.write(STORAGE_KEY, this.state());
  }
}
```

## Regras

- `@Injectable({ providedIn: 'root' })`. Não declarar em providers de componente sem motivo.
- Dependências via `inject()`. Não constructor injection.
- Estado interno em `signal()`. Exposto para fora via `computed()` (read-only).
- Mutação só pelo próprio service via `set`/`update`. Componentes não fazem `state.set(...)`.
- **Persistência via chamada explícita `this.persist()`** após cada mutação. Não use `effect()` para persistir — effects rodam em microtask e quebram testes síncronos. Esse é o padrão real do `BookmarkService` no projeto.
- Métodos públicos sempre tipados com retorno explícito.
- Constantes (storage keys, etc) em `const STORAGE_KEY = '...'` no topo do arquivo, não inline.

## Anti-padrões

- `service.state.set(...)` no componente
- Service expondo o `signal` writable direto (deve expor `computed`)
- `effect(() => this.storage.write(...))` — assíncrono, quebra testes
- Service que toca DOM (`document`, `ElementRef`)
- Service sem teste

## Onde ver exemplo

- `src/app/core/bookmark.service.ts` — service de domínio com signals + persistência explícita (`persist()` chamado após cada mutação)
- `src/app/core/storage.service.ts` — wrapper sobre LocalStorage

## Como testar

Ver `testing-guide.md`. Resumo: `TestBed.inject(Service)`, `localStorage.clear()` em `beforeEach`, assert nos signals via `service.items()`.
