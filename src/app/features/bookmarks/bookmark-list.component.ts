import { Component, inject, signal } from '@angular/core';
import { BookmarkService } from '@app/core/bookmark.service';
import { Bookmark, BookmarkInput } from '@app/core/bookmark.model';
import { BookmarkCardComponent } from './bookmark-card.component';
import { BookmarkFormComponent } from './bookmark-form.component';

@Component({
  selector: 'app-bookmark-list',
  standalone: true,
  imports: [BookmarkCardComponent, BookmarkFormComponent],
  templateUrl: './bookmark-list.component.html',
})
export class BookmarkListComponent {
  private readonly service = inject(BookmarkService);

  protected readonly bookmarks = this.service.bookmarks;
  protected readonly showForm = signal(false);
  protected readonly editing = signal<Bookmark | null>(null);

  protected openCreate(): void {
    this.editing.set(null);
    this.showForm.set(true);
  }

  protected openEdit(id: string): void {
    const b = this.bookmarks().find((x) => x.id === id);
    if (b) {
      this.editing.set(b);
      this.showForm.set(true);
    }
  }

  protected closeForm(): void {
    this.showForm.set(false);
    this.editing.set(null);
  }

  protected handleSave(input: BookmarkInput): void {
    const editing = this.editing();
    if (editing) {
      this.service.update(editing.id, input);
    } else {
      this.service.add(input);
    }
    this.closeForm();
  }

  protected handleDelete(id: string): void {
    if (confirm('Excluir este bookmark?')) {
      this.service.remove(id);
    }
  }
}
