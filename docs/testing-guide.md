# Testing Guide

## Framework

Vitest nativo via `@angular/build:unit-test`. Angular TestBed para componentes/services. Vitest globals configurados (`describe`/`it`/`expect`/`beforeEach` disponíveis sem import).

## Service test

```ts
import { TestBed } from '@angular/core/testing';
import { FooService } from './foo.service';

describe('FooService', () => {
  let service: FooService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(FooService);
  });

  it('starts empty', () => {
    expect(service.items()).toEqual([]);
  });

  it('add() persists to localStorage', () => {
    service.add({ name: 'x' });
    expect(localStorage.getItem('foo')).toContain('"name":"x"');
  });
});
```

## Component test

```ts
import { TestBed } from '@angular/core/testing';
import { FooComponent } from './foo.component';

describe('FooComponent', () => {
  it('emits action when button clicked', () => {
    const fixture = TestBed.createComponent(FooComponent);
    fixture.componentRef.setInput('label', 'go');
    fixture.detectChanges();

    let emitted: string | null = null;
    fixture.componentInstance.action.subscribe((v) => (emitted = v));

    const btn = fixture.nativeElement.querySelector('[data-testid="go"]');
    btn.click();

    expect(emitted).toBe('go');
  });
});
```

## Padrões

- **`data-testid`** para queryselector. Não usar classes CSS de Tailwind como seletor de teste.
- **Caminho feliz primeiro.** Depois 1 caso de erro relevante.
- **`localStorage.clear()`** em `beforeEach` quando o teste toca persistência.
- **Mocks só quando necessário.** Prefira o serviço real com LocalStorage de jsdom.
- **Não testar template trivial.** Texto estático não precisa de assertion.
- **Async:** use `await new Promise(r => setTimeout(r, N))` quando precisar de tempo passar (ex: `createdAt` diferentes).
- **Não importar de `'vitest'`** — globals já configurados via `tsconfig.spec.json`.

## O que NÃO testar

- Cor, padding, classes Tailwind (não-funcional).
- Componente de apresentação trivial (`tag-badge` só renderiza). Sua cobertura vem indireto via `bookmark-card.spec`.
- Configuração do Angular (`app.config.ts`, `app.routes.ts`).

## Como rodar

```bash
npm run test                              # single run
npm run test:ci                           # single run + coverage
npm run test -- --include=src/path.spec.ts # arquivo específico
npm run test:watch                        # watch mode
```
