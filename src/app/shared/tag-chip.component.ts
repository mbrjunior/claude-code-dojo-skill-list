// src/app/shared/tag-chip.component.ts
import { Component, computed, input, output } from '@angular/core';

@Component({
  selector: 'app-tag-chip',
  standalone: true,
  template: `
    <button
      type="button"
      [class]="classes()"
      [attr.aria-pressed]="active()"
      [attr.data-testid]="testId()"
      (click)="toggled.emit(label())"
    >
      #{{ label() }}
    </button>
  `,
})
export class TagChipComponent {
  readonly label = input.required<string>();
  readonly active = input<boolean>(false);
  readonly testId = input<string | undefined>(undefined);
  readonly toggled = output<string>();

  protected readonly classes = computed(() =>
    this.active()
      ? 'inline-flex items-center rounded-full bg-indigo-600 px-2.5 py-0.5 text-xs font-medium text-white hover:bg-indigo-700 transition-colors'
      : 'inline-flex items-center rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-medium text-indigo-700 hover:bg-indigo-200 transition-colors',
  );
}
