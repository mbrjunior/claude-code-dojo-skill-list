// src/app/features/skills/skill-card.component.ts
import { Component, input, output } from '@angular/core';
import { Skill } from '@app/core/skill.model';
import { TagChipComponent } from '@app/shared/tag-chip.component';

@Component({
  selector: 'app-skill-card',
  standalone: true,
  imports: [TagChipComponent],
  template: `
    <article
      class="flex flex-col gap-2 rounded-lg border border-gray-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md"
    >
      <header class="flex items-start justify-between gap-3">
        <div class="min-w-0">
          <h3 class="truncate font-mono text-sm font-semibold text-gray-900">
            {{ skill().name }}
          </h3>
          <p class="mt-1 text-sm text-gray-600">{{ skill().description }}</p>
        </div>
        <div class="flex shrink-0 gap-1">
          <button
            type="button"
            data-testid="edit"
            aria-label="Editar skill"
            class="rounded-md px-2 py-1 text-xs text-gray-600 hover:bg-gray-100"
            (click)="edit.emit(skill().id)"
          >
            ✏️
          </button>
          <button
            type="button"
            data-testid="delete"
            aria-label="Excluir skill"
            class="rounded-md px-2 py-1 text-xs text-red-600 hover:bg-red-50"
            (click)="remove.emit(skill().id)"
          >
            🗑️
          </button>
        </div>
      </header>

      @if (skill().sourceUrl) {
        <a
          [href]="skill().sourceUrl"
          target="_blank"
          rel="noopener"
          class="truncate text-xs text-indigo-600 hover:underline"
        >
          {{ skill().sourceUrl }}
        </a>
      }

      @if (skill().tags.length > 0) {
        <div class="mt-1 flex flex-wrap gap-1.5">
          @for (tag of skill().tags; track tag) {
            <app-tag-chip [label]="tag" (toggled)="tagClick.emit($event)" />
          }
        </div>
      }
    </article>
  `,
})
export class SkillCardComponent {
  readonly skill = input.required<Skill>();
  readonly edit = output<string>();
  readonly remove = output<string>();
  readonly tagClick = output<string>();
}
