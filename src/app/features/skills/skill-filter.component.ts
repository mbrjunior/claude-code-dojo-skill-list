// src/app/features/skills/skill-filter.component.ts
import { Component, computed, inject } from '@angular/core';
import { SkillService } from '@app/core/skill.service';
import { TagChipComponent } from '@app/shared/tag-chip.component';

@Component({
  selector: 'app-skill-filter',
  standalone: true,
  imports: [TagChipComponent],
  template: `
    <section class="space-y-3 border-b border-gray-200 bg-gray-50 px-6 py-4">
      <div>
        <label for="search" class="sr-only">Buscar skills</label>
        <input
          id="search"
          data-testid="search"
          type="search"
          placeholder="Buscar por nome ou descrição..."
          [value]="searchTerm()"
          (input)="onSearch(asValue($event))"
          class="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
        />
      </div>

      @if (allTags().length > 0) {
        <div class="flex flex-wrap items-center gap-1.5">
          <span class="text-xs font-medium text-gray-600">Filtrar por tag:</span>
          @for (tag of allTags(); track tag) {
            <app-tag-chip
              [label]="tag"
              [active]="isActive(tag)"
              [testId]="'chip-' + tag"
              (toggled)="onToggle($event)"
            />
          }
          @if (hasActiveFilters()) {
            <button
              type="button"
              data-testid="clear"
              class="ml-2 text-xs text-indigo-600 hover:underline"
              (click)="onClear()"
            >
              Limpar filtros
            </button>
          }
        </div>
      }
    </section>
  `,
})
export class SkillFilterComponent {
  private readonly service = inject(SkillService);

  protected readonly searchTerm = this.service.searchTerm;
  protected readonly activeTags = this.service.activeTags;
  protected readonly allTags = this.service.allTags;

  protected readonly hasActiveFilters = computed(
    () => this.searchTerm().length > 0 || this.activeTags().length > 0,
  );

  protected isActive(tag: string): boolean {
    return this.activeTags().includes(tag);
  }

  protected onSearch(value: string): void {
    this.service.setSearchTerm(value);
  }

  protected onToggle(tag: string): void {
    this.service.toggleTag(tag);
  }

  protected onClear(): void {
    this.service.clearFilters();
  }

  protected asValue(event: Event): string {
    return (event.target as HTMLInputElement).value;
  }
}
