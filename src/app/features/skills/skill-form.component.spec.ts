// src/app/features/skills/skill-form.component.spec.ts
import { describe, it, expect, beforeEach } from 'vitest';
import { TestBed } from '@angular/core/testing';
import { SkillFormComponent } from './skill-form.component';
import { SkillInput } from '@app/core/skill.model';

describe('SkillFormComponent', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  function fillRequired(
    el: HTMLElement,
    name = 'my-skill',
    description = 'Some description',
  ): void {
    const nameEl = el.querySelector(
      '[data-testid="name"]',
    ) as HTMLInputElement;
    nameEl.value = name;
    nameEl.dispatchEvent(new Event('input'));
    const descEl = el.querySelector(
      '[data-testid="description"]',
    ) as HTMLTextAreaElement;
    descEl.value = description;
    descEl.dispatchEvent(new Event('input'));
  }

  it('emite save com dados válidos no submit', () => {
    const fixture = TestBed.createComponent(SkillFormComponent);
    let emitted: SkillInput | undefined;
    fixture.componentRef.instance.save.subscribe((v) => (emitted = v));
    fixture.detectChanges();
    fillRequired(fixture.nativeElement);
    fixture.detectChanges();
    const form = fixture.nativeElement.querySelector(
      '[data-testid="form"]',
    ) as HTMLFormElement;
    form.dispatchEvent(new Event('submit', { cancelable: true }));
    expect(emitted).toEqual({
      name: 'my-skill',
      description: 'Some description',
      content: '',
      sourceUrl: '',
      tags: [],
    });
  });

  it('emite cancelled ao clicar Cancelar', () => {
    const fixture = TestBed.createComponent(SkillFormComponent);
    let cancelled = false;
    fixture.componentRef.instance.cancelled.subscribe(() => (cancelled = true));
    fixture.detectChanges();
    (
      fixture.nativeElement.querySelector(
        '[data-testid="cancel"]',
      ) as HTMLButtonElement
    ).click();
    expect(cancelled).toBe(true);
  });

  it('submit é bloqueado se name não bate regex', () => {
    const fixture = TestBed.createComponent(SkillFormComponent);
    let emitted = false;
    fixture.componentRef.instance.save.subscribe(() => (emitted = true));
    fixture.detectChanges();
    fillRequired(fixture.nativeElement, 'Invalid Name', 'desc');
    fixture.detectChanges();
    const form = fixture.nativeElement.querySelector(
      '[data-testid="form"]',
    ) as HTMLFormElement;
    form.dispatchEvent(new Event('submit', { cancelable: true }));
    expect(emitted).toBe(false);
  });
});
