// src/app/features/skills/skill-filter.component.spec.ts
import { describe, beforeEach, it, expect } from 'vitest';
import { TestBed } from '@angular/core/testing';
import { SkillFilterComponent } from './skill-filter.component';
import { SkillService } from '@app/core/skill.service';

describe('SkillFilterComponent', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
  });

  it('digitar no input atualiza service.searchTerm', () => {
    const fixture = TestBed.createComponent(SkillFilterComponent);
    fixture.detectChanges();
    const svc = TestBed.inject(SkillService);
    const input = fixture.nativeElement.querySelector(
      '[data-testid="search"]',
    ) as HTMLInputElement;
    input.value = 'tdd';
    input.dispatchEvent(new Event('input'));
    expect(svc.searchTerm()).toBe('tdd');
  });

  it('click em chip toggle no service.activeTags', () => {
    const svc = TestBed.inject(SkillService);
    svc.add({ name: 'a', description: 'd', tags: ['process'] });
    const fixture = TestBed.createComponent(SkillFilterComponent);
    fixture.detectChanges();
    const chip = fixture.nativeElement.querySelector(
      '[data-testid="chip-process"]',
    ) as HTMLButtonElement;
    chip.click();
    expect(svc.activeTags()).toContain('process');
  });

  it('click em Limpar reseta filtros', () => {
    const svc = TestBed.inject(SkillService);
    svc.add({ name: 'x', description: 'd', tags: ['y'] });
    svc.setSearchTerm('x');
    svc.toggleTag('y');
    const fixture = TestBed.createComponent(SkillFilterComponent);
    fixture.detectChanges();
    const btn = fixture.nativeElement.querySelector(
      '[data-testid="clear"]',
    ) as HTMLButtonElement;
    btn.click();
    expect(svc.searchTerm()).toBe('');
    expect(svc.activeTags()).toEqual([]);
  });
});
