# Styling

## Stack

Tailwind v4 via PostCSS. Sem CSS modules. Sem styleUrls (na maioria dos casos).

## Padrões visuais do projeto

- **Cor primária:** indigo (`indigo-600` botões, `indigo-500` borda focus, `indigo-100/700` chips).
- **Cor de erro:** red (`red-600`, `red-50`).
- **Cor de neutro:** gray (`gray-200` borda, `gray-50/100` hover, `gray-600/700/900` texto).
- **Borda padrão:** `border border-gray-200 rounded-lg`.
- **Sombra padrão:** `shadow-sm hover:shadow`.
- **Padding de container:** `p-6`.
- **Espaçamento entre itens:** `gap-3` em grids/flex.

## Componentes recorrentes

### Botão primário

```html
<button
  class="rounded-md bg-indigo-600 px-3 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-indigo-300"
>
  Texto
</button>
```

### Botão ghost / secundário

```html
<button class="rounded-md px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-100">Texto</button>
```

### Botão destrutivo

```html
<button class="rounded-md px-2 py-1 text-xs text-red-600 hover:bg-red-50">Excluir</button>
```

### Input de formulário

```html
<input
  class="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
/>
```

### Card

```html
<article
  class="rounded-lg border border-gray-200 bg-white p-4 shadow-sm hover:shadow transition-shadow"
>
  ...
</article>
```

## Regras

- **Usar utilitários Tailwind.** Não criar classes custom em `styles.css`.
- **Não usar `@apply`** a menos que seja claramente um benefício.
- **Responsividade:** mobile-first. Breakpoints só quando necessário (`sm:` `md:`).
- **Acessibilidade:** use `aria-label` em botões só com ícone. Texto visível é melhor. Em labels de formulário, sempre linkar via `for`/`id`.

## Anti-padrões

- `<div style="color: red">` — use `text-red-600`
- Adicionar `styleUrls` sem motivo forte
- CSS global em `styles.css` para coisas locais a um componente
- Cores fora da paleta (sky, emerald, rose) sem brainstorm
