import { describe, it, expect, beforeEach } from 'vitest';
import { TestBed } from '@angular/core/testing';
import { AppHeaderComponent } from './app-header.component';

describe('AppHeaderComponent', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('renderiza title e count', () => {
    const fixture = TestBed.createComponent(AppHeaderComponent);
    fixture.componentRef.setInput('count', 12);
    fixture.componentRef.setInput('title', 'Claude Code Skills');
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('Claude Code Skills');
    expect(el.textContent).toContain('12 skills total');
  });

  it('emite create ao clicar no botão', () => {
    const fixture = TestBed.createComponent(AppHeaderComponent);
    fixture.componentRef.setInput('count', 0);
    let emitted = false;
    fixture.componentRef.instance.create.subscribe(() => (emitted = true));
    fixture.detectChanges();
    (fixture.nativeElement.querySelector('[data-testid="create"]') as HTMLButtonElement).click();
    expect(emitted).toBe(true);
  });
});
