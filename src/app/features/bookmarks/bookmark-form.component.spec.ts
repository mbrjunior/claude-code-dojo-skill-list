import { TestBed } from '@angular/core/testing';
import { BookmarkFormComponent } from './bookmark-form.component';

function setInput(el: HTMLInputElement | HTMLTextAreaElement, value: string) {
  el.value = value;
  el.dispatchEvent(new Event('input'));
}

describe('BookmarkFormComponent', () => {
  it('disables submit when title/url are empty', () => {
    const fixture = TestBed.createComponent(BookmarkFormComponent);
    fixture.detectChanges();
    const btn = fixture.nativeElement.querySelector('[data-testid="submit"]') as HTMLButtonElement;
    expect(btn.disabled).toBe(true);
  });

  it('emits save with parsed tags when submitted', () => {
    const fixture = TestBed.createComponent(BookmarkFormComponent);
    fixture.detectChanges();

    const title = fixture.nativeElement.querySelector('[data-testid="title"]');
    const url = fixture.nativeElement.querySelector('[data-testid="url"]');
    const tags = fixture.nativeElement.querySelector('[data-testid="tags"]');
    setInput(title, 'Angular');
    setInput(url, 'https://angular.dev');
    setInput(tags, 'ng, web');
    fixture.detectChanges();

    let emitted: unknown = null;
    fixture.componentInstance.save.subscribe((v) => (emitted = v));
    fixture.nativeElement.querySelector('[data-testid="form"]').dispatchEvent(new Event('submit'));
    fixture.detectChanges();

    expect(emitted).toEqual({
      url: 'https://angular.dev',
      title: 'Angular',
      description: '',
      tags: ['ng', 'web'],
    });
  });
});
