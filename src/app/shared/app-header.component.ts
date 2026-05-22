// src/app/shared/app-header.component.ts
import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  template: `
    <header
      class="flex items-center justify-between border-b border-gray-200 bg-white px-6 py-4"
    >
      <div class="flex items-center gap-3">
        <span class="text-2xl" aria-hidden="true">🧠</span>
        <div>
          <h1 class="text-lg font-semibold text-gray-900">{{ title() }}</h1>
          <p class="text-xs text-gray-500">{{ count() }} skills total</p>
        </div>
      </div>
      <button
        type="button"
        data-testid="create"
        class="rounded-md bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-indigo-700"
        (click)="create.emit()"
      >
        + Nova skill
      </button>
    </header>
  `,
})
export class AppHeaderComponent {
  readonly title = input<string>('Claude Code Skills');
  readonly count = input.required<number>();
  readonly create = output<void>();
}
