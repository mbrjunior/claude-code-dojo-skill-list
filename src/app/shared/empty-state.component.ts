// src/app/shared/empty-state.component.ts
import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-empty-state',
  standalone: true,
  template: `
    <div
      class="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 px-6 py-12 text-center"
    >
      <p class="text-base font-medium text-gray-900">{{ title() }}</p>
      <p class="mt-1 text-sm text-gray-600">{{ message() }}</p>
      @if (actionLabel(); as label) {
        <button
          type="button"
          data-testid="empty-action"
          class="mt-4 rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
          (click)="actionClicked.emit()"
        >
          {{ label }}
        </button>
      }
    </div>
  `,
})
export class EmptyStateComponent {
  readonly title = input.required<string>();
  readonly message = input.required<string>();
  readonly actionLabel = input<string | undefined>(undefined);
  readonly actionClicked = output<void>();
}
