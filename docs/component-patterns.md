# Component Patterns

## Quando usar

Sempre que criar componente novo.

## Padrão

```ts
import { Component, input, output, signal, computed } from '@angular/core';

@Component({
  selector: 'app-foo',
  standalone: true,
  imports: [],
  template: `
    <div>
      @if (visible()) {
        <p>{{ label() }}</p>
      }
      <button (click)="action.emit(label())">Go</button>
    </div>
  `,
})
export class FooComponent {
  // 1. inputs primeiro (signal API)
  readonly label = input.required<string>();
  readonly visible = input(true);

  // 2. outputs depois
  readonly action = output<string>();

  // 3. estado local privado
  protected count = signal(0);

  // 4. derivados
  protected display = computed(() => `${this.label()} (${this.count()})`);

  // 5. métodos protected (usados no template) ou private (usados internamente)
  protected increment(): void {
    this.count.update((n) => n + 1);
  }
}
```

## Regras

- `standalone: true` sempre.
- `imports: []` lista exata. Não usa `BrowserModule`.
- `template` inline se < 30 linhas; senão `templateUrl` em `.html` separado.
- `selector` prefixo `app-`, kebab-case.
- **Inputs:** `input()` / `input.required<T>()`. Não `@Input()`.
- **Outputs:** `output<T>()`. Não `EventEmitter` direto.
- **Estado local:** `signal()`. Não `BehaviorSubject` para estado interno.
- **Estilo:** Tailwind no template. Sem `styleUrls` na grande maioria dos casos.
- **`protected`** para membros usados no template. `private` para internos. `readonly` para inputs/outputs.

## Formulários

Para inputs de formulário em componentes signal-based, prefira **native bindings**:

```html
<input [value]="title()" (input)="title.set($any($event.target).value)" />
```

NÃO use `[(ngModel)]` — ngModel + signals atualiza assíncrono (`whenStable`) e complica testes que usam `fixture.detectChanges()` síncrono. Veja `bookmark-form.component.ts` como exemplo.

## Anti-padrões

- `@Input() label: string;` — use `input.required<string>()`
- `*ngIf="x"` — use `@if (x)`
- `*ngFor="let x of xs"` — use `@for (x of xs; track x.id)`
- Constructor injection com `private foo: FooService` — use `inject(FooService)`
- Nome de output igual a evento DOM nativo (`cancel`, `click`, `select`) — use past-tense (`cancelled`, `clicked`, `selected`). Lint flagga via `@angular-eslint/no-output-native`. Exemplo real no projeto: o `BookmarkFormComponent` emite `cancelled`, não `cancel`.
- Componente que mistura responsabilidade de feature + primitivo (não fica em `shared/`)

## Onde ver exemplo

- `src/app/features/bookmarks/bookmark-card.component.ts` — feature com inputs/outputs/Tailwind/control flow
- `src/app/features/bookmarks/bookmark-form.component.ts` — formulário com native bindings + signal state + output `cancelled`
- `src/app/shared/tag-badge.component.ts` — primitivo simples

## Como testar

Ver `testing-guide.md`. Resumo: `TestBed.createComponent` + `componentRef.setInput` para inputs + `componentInstance.<output>.subscribe()` + `nativeElement.querySelector('[data-testid="..."]')`.
