// src/app/features/skills/skill-card.component.spec.ts
import { describe, it, expect, beforeEach } from 'vitest';
import { TestBed } from '@angular/core/testing';
import { SkillCardComponent } from './skill-card.component';
import { Skill } from '@app/core/skill.model';

const skill: Skill = {
  id: 'abc',
  name: 'tdd-workflow',
  description: 'Run TDD loop',
  tags: ['process', 'testing'],
  sourceUrl: 'https://example.com/skill',
  createdAt: 1,
};

describe('SkillCardComponent', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('renderiza name, description e tags', () => {
    const fixture = TestBed.createComponent(SkillCardComponent);
    fixture.componentRef.setInput('skill', skill);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('tdd-workflow');
    expect(el.textContent).toContain('Run TDD loop');
    expect(el.textContent).toContain('process');
    expect(el.textContent).toContain('testing');
  });

  it('emite edit com id ao clicar Editar', () => {
    const fixture = TestBed.createComponent(SkillCardComponent);
    fixture.componentRef.setInput('skill', skill);
    let emitted: string | undefined;
    fixture.componentRef.instance.edit.subscribe((id) => (emitted = id));
    fixture.detectChanges();
    fixture.nativeElement
      .querySelector('[data-testid="edit"]')
      .click();
    expect(emitted).toBe('abc');
  });

  it('emite remove com id ao clicar Excluir', () => {
    const fixture = TestBed.createComponent(SkillCardComponent);
    fixture.componentRef.setInput('skill', skill);
    let emitted: string | undefined;
    fixture.componentRef.instance.remove.subscribe((id) => (emitted = id));
    fixture.detectChanges();
    fixture.nativeElement
      .querySelector('[data-testid="delete"]')
      .click();
    expect(emitted).toBe('abc');
  });

  it('emite tagClick ao clicar num chip', () => {
    const fixture = TestBed.createComponent(SkillCardComponent);
    fixture.componentRef.setInput('skill', skill);
    let emitted: string | undefined;
    fixture.componentRef.instance.tagClick.subscribe((t) => (emitted = t));
    fixture.detectChanges();
    const chip = fixture.nativeElement.querySelectorAll('app-tag-chip button')[0] as HTMLButtonElement;
    chip.click();
    expect(emitted).toBe('process');
  });
});
