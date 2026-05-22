import { Component, computed, input, output, signal } from '@angular/core';
import { Bookmark, BookmarkInput } from '@app/core/bookmark.model';

@Component({
  selector: 'app-bookmark-form',
  standalone: true,
  template: `
    <form data-testid="form" class="space-y-3" (submit)="onSubmit($event)">
      <div>
        <label for="bookmark-title" class="block text-xs font-medium text-gray-700"> Título </label>
        <input
          id="bookmark-title"
          data-testid="title"
          type="text"
          name="title"
          maxlength="200"
          [value]="title()"
          (input)="title.set(asValue($event))"
          class="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
        />
      </div>

      <div>
        <label for="bookmark-url" class="block text-xs font-medium text-gray-700">URL</label>
        <input
          id="bookmark-url"
          data-testid="url"
          type="url"
          name="url"
          [value]="url()"
          (input)="url.set(asValue($event))"
          class="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
        />
      </div>

      <div>
        <label for="bookmark-description" class="block text-xs font-medium text-gray-700">
          Descrição (opcional)
        </label>
        <textarea
          id="bookmark-description"
          data-testid="description"
          name="description"
          rows="2"
          maxlength="1000"
          [value]="description()"
          (input)="description.set(asValue($event))"
          class="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
        ></textarea>
      </div>

      <div>
        <label for="bookmark-tags" class="block text-xs font-medium text-gray-700">
          Tags (separadas por vírgula)
        </label>
        <input
          id="bookmark-tags"
          data-testid="tags"
          type="text"
          name="tags"
          [value]="tagsInput()"
          (input)="tagsInput.set(asValue($event))"
          class="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
        />
      </div>

      <div class="flex justify-end gap-2 pt-1">
        <button
          type="button"
          (click)="cancelled.emit()"
          class="rounded-md px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-100"
        >
          Cancelar
        </button>
        <button
          type="submit"
          data-testid="submit"
          [disabled]="!isValid()"
          class="rounded-md bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-indigo-300"
        >
          Salvar
        </button>
      </div>
    </form>
  `,
})
export class BookmarkFormComponent {
  readonly initial = input<Bookmark | null>(null);
  readonly save = output<BookmarkInput>();
  readonly cancelled = output<void>();

  protected readonly title = signal('');
  protected readonly url = signal('');
  protected readonly description = signal('');
  protected readonly tagsInput = signal('');

  protected readonly isValid = computed(
    () => this.title().trim().length > 0 && this.url().trim().length > 0,
  );

  constructor() {
    queueMicrotask(() => {
      const b = this.initial();
      if (b) {
        this.title.set(b.title);
        this.url.set(b.url);
        this.description.set(b.description ?? '');
        this.tagsInput.set(b.tags.join(', '));
      }
    });
  }

  protected asValue(event: Event): string {
    return (event.target as HTMLInputElement | HTMLTextAreaElement).value;
  }

  protected onSubmit(event: Event): void {
    event.preventDefault();
    if (!this.isValid()) return;
    this.save.emit({
      title: this.title().trim(),
      url: this.url().trim(),
      description: this.description().trim(),
      tags: this.parseTags(this.tagsInput()),
    });
  }

  private parseTags(raw: string): string[] {
    const seen = new Set<string>();
    return raw
      .split(',')
      .map((t) => t.trim().toLowerCase())
      .filter((t) => t.length > 0)
      .filter((t) => (seen.has(t) ? false : (seen.add(t), true)))
      .slice(0, 10);
  }
}
