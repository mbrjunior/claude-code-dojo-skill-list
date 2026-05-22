import { TestBed } from '@angular/core/testing';
import { BookmarkCardComponent } from './bookmark-card.component';

const bookmark = {
  id: '1',
  url: 'https://angular.dev',
  title: 'Angular',
  description: 'Modern web framework',
  tags: ['ng', 'web'],
  createdAt: Date.now(),
};

function render() {
  const fixture = TestBed.createComponent(BookmarkCardComponent);
  fixture.componentRef.setInput('bookmark', bookmark);
  fixture.detectChanges();
  return fixture;
}

describe('BookmarkCardComponent', () => {
  it('renders title and url', () => {
    const fixture = render();
    const text = fixture.nativeElement.textContent ?? '';
    expect(text).toContain('Angular');
    expect(text).toContain('https://angular.dev');
  });

  it('renders all tags', () => {
    const fixture = render();
    const text = fixture.nativeElement.textContent ?? '';
    expect(text).toContain('ng');
    expect(text).toContain('web');
  });

  it('emits edit when edit button clicked', () => {
    const fixture = render();
    let emitted: string | null = null;
    fixture.componentInstance.edit.subscribe((id) => (emitted = id));
    const btn = fixture.nativeElement.querySelector('[data-testid="edit"]');
    btn.click();
    expect(emitted).toBe('1');
  });

  it('emits delete when delete button clicked', () => {
    const fixture = render();
    let emitted: string | null = null;
    fixture.componentInstance.delete.subscribe((id) => (emitted = id));
    const btn = fixture.nativeElement.querySelector('[data-testid="delete"]');
    btn.click();
    expect(emitted).toBe('1');
  });
});
