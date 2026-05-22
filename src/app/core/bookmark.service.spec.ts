import { TestBed } from '@angular/core/testing';
import { BookmarkService } from './bookmark.service';
import { StorageService } from './storage.service';

describe('BookmarkService', () => {
  let service: BookmarkService;
  let storage: StorageService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(BookmarkService);
    storage = TestBed.inject(StorageService);
  });

  it('starts empty when storage has nothing', () => {
    expect(service.bookmarks()).toEqual([]);
  });

  it('add() creates a bookmark with generated id and createdAt', () => {
    const created = service.add({
      url: 'https://angular.dev',
      title: 'Angular',
      tags: ['ng'],
    });
    expect(created.id).toBeTruthy();
    expect(created.createdAt).toBeGreaterThan(0);
    expect(service.bookmarks()).toHaveLength(1);
  });

  it('add() persists to localStorage', () => {
    service.add({ url: 'https://x.dev', title: 'X', tags: [] });
    const persisted = storage.read<unknown[]>('bookmarks');
    expect(persisted).toHaveLength(1);
  });

  it('update() replaces a bookmark by id', () => {
    const b = service.add({ url: 'https://a', title: 'A', tags: [] });
    service.update(b.id, { title: 'A renamed' });
    expect(service.bookmarks()[0].title).toBe('A renamed');
  });

  it('remove() drops a bookmark by id', () => {
    const b = service.add({ url: 'https://a', title: 'A', tags: [] });
    service.remove(b.id);
    expect(service.bookmarks()).toEqual([]);
  });

  it('orders bookmarks by createdAt desc', async () => {
    const a = service.add({ url: 'https://a', title: 'A', tags: [] });
    await new Promise((r) => setTimeout(r, 5));
    const b = service.add({ url: 'https://b', title: 'B', tags: [] });
    expect(service.bookmarks()[0].id).toBe(b.id);
    expect(service.bookmarks()[1].id).toBe(a.id);
  });

  it('loads from localStorage when service is created with existing data', () => {
    storage.write('bookmarks', [{ id: '1', url: 'https://x', title: 'X', tags: [], createdAt: 1 }]);
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({});
    const fresh = TestBed.inject(BookmarkService);
    expect(fresh.bookmarks()).toHaveLength(1);
  });
});
