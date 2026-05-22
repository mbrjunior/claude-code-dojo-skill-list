import { Component, input, output } from '@angular/core';
import { Bookmark } from '@app/core/bookmark.model';
import { TagBadgeComponent } from '@app/shared/tag-badge.component';

@Component({
  selector: 'app-bookmark-card',
  standalone: true,
  imports: [TagBadgeComponent],
  template: `
    <article
      class="rounded-lg border border-gray-200 bg-white p-4 shadow-sm hover:shadow transition-shadow"
    >
      <header class="flex items-start justify-between gap-3">
        <div class="min-w-0">
          <h3 class="truncate text-base font-semibold text-gray-900">
            {{ bookmark().title }}
          </h3>
          <a
            [href]="bookmark().url"
            target="_blank"
            rel="noopener"
            class="block truncate text-sm text-indigo-600 hover:underline"
          >
            {{ bookmark().url }}
          </a>
        </div>
        <div class="flex shrink-0 gap-1">
          <button
            type="button"
            data-testid="edit"
            class="rounded-md px-2 py-1 text-xs text-gray-600 hover:bg-gray-100"
            (click)="edit.emit(bookmark().id)"
          >
            Editar
          </button>
          <button
            type="button"
            data-testid="delete"
            class="rounded-md px-2 py-1 text-xs text-red-600 hover:bg-red-50"
            (click)="delete.emit(bookmark().id)"
          >
            Excluir
          </button>
        </div>
      </header>

      @if (bookmark().description) {
        <p class="mt-2 text-sm text-gray-600">{{ bookmark().description }}</p>
      }

      @if (bookmark().tags.length > 0) {
        <div class="mt-3 flex flex-wrap gap-1.5">
          @for (tag of bookmark().tags; track tag) {
            <app-tag-badge [label]="tag" />
          }
        </div>
      }
    </article>
  `,
})
export class BookmarkCardComponent {
  readonly bookmark = input.required<Bookmark>();
  readonly edit = output<string>();
  readonly delete = output<string>();
}
