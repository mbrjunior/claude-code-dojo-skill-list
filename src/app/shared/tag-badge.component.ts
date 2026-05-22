import { Component, input } from '@angular/core';

@Component({
  selector: 'app-tag-badge',
  standalone: true,
  template: `
    <span
      class="inline-flex items-center rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-medium text-indigo-700"
    >
      #{{ label() }}
    </span>
  `,
})
export class TagBadgeComponent {
  readonly label = input.required<string>();
}
