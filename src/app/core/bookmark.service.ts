import { Injectable, computed, inject, signal } from '@angular/core';
import { Bookmark, BookmarkInput } from './bookmark.model';
import { StorageService } from './storage.service';

const STORAGE_KEY = 'bookmarks';

@Injectable({ providedIn: 'root' })
export class BookmarkService {
  private readonly storage = inject(StorageService);
  private readonly state = signal<Bookmark[]>(this.load());

  readonly bookmarks = computed(() => [...this.state()].sort((a, b) => b.createdAt - a.createdAt));

  add(input: BookmarkInput): Bookmark {
    const bookmark: Bookmark = {
      id: crypto.randomUUID(),
      createdAt: Date.now(),
      ...input,
    };
    this.state.update((list) => [...list, bookmark]);
    this.persist();
    return bookmark;
  }

  update(id: string, patch: Partial<BookmarkInput>): void {
    this.state.update((list) => list.map((b) => (b.id === id ? { ...b, ...patch } : b)));
    this.persist();
  }

  remove(id: string): void {
    this.state.update((list) => list.filter((b) => b.id !== id));
    this.persist();
  }

  private load(): Bookmark[] {
    return this.storage.read<Bookmark[]>(STORAGE_KEY) ?? [];
  }

  private persist(): void {
    this.storage.write(STORAGE_KEY, this.state());
  }
}
