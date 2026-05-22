import { TestBed } from '@angular/core/testing';
import { StorageService } from './storage.service';

describe('StorageService', () => {
  let service: StorageService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(StorageService);
  });

  it('returns null when key is missing', () => {
    expect(service.read<unknown>('missing')).toBeNull();
  });

  it('writes and reads back a value', () => {
    service.write('bookmarks', [{ id: '1', title: 'A' }]);
    expect(service.read<{ id: string; title: string }[]>('bookmarks')).toEqual([
      { id: '1', title: 'A' },
    ]);
  });

  it('returns null for malformed JSON', () => {
    localStorage.setItem('broken', '{ not json');
    expect(service.read<unknown>('broken')).toBeNull();
  });

  it('clears all keys it has touched', () => {
    service.write('a', 1);
    service.write('b', 2);
    service.clear('a');
    expect(service.read('a')).toBeNull();
    expect(service.read('b')).toBe(2);
  });
});
