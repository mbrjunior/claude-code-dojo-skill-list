import { describe, it, expect, beforeEach } from 'vitest';
import { TestBed } from '@angular/core/testing';
import { EmptyStateComponent } from './empty-state.component';

describe('EmptyStateComponent', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('renderiza title, message e action button quando actionLabel é dado', () => {
    const fixture = TestBed.createComponent(EmptyStateComponent);
    fixture.componentRef.setInput('title', 'Sem skills');
    fixture.componentRef.setInput('message', 'Comece adicionando');
    fixture.componentRef.setInput('actionLabel', 'Adicionar');
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('Sem skills');
    expect(el.textContent).toContain('Comece adicionando');
    expect(el.querySelector('[data-testid="empty-action"]')).not.toBeNull();
  });

  it('emite actionClicked ao clicar no botão', () => {
    const fixture = TestBed.createComponent(EmptyStateComponent);
    fixture.componentRef.setInput('title', 'X');
    fixture.componentRef.setInput('message', 'Y');
    fixture.componentRef.setInput('actionLabel', 'Click');
    let emitted = false;
    fixture.componentRef.instance.actionClicked.subscribe(() => (emitted = true));
    fixture.detectChanges();
    (
      fixture.nativeElement.querySelector('[data-testid="empty-action"]') as HTMLButtonElement
    ).click();
    expect(emitted).toBe(true);
  });
});
