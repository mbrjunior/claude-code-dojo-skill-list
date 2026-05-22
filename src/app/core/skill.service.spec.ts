// src/app/core/skill.service.spec.ts
import { TestBed } from '@angular/core/testing';
import { describe, beforeEach, it, expect } from 'vitest';
import { SkillService } from './skill.service';
import { SkillInput } from './skill.model';

const sample = (overrides: Partial<SkillInput> = {}): SkillInput => ({
  name: 'tdd-workflow',
  description: 'Run TDD loop',
  tags: ['process'],
  ...overrides,
});

describe('SkillService', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
  });

  it('add gera id+createdAt e persiste', () => {
    const svc = TestBed.inject(SkillService);
    const skill = svc.add(sample());
    expect(skill.id).toBeTruthy();
    expect(skill.createdAt).toBeGreaterThan(0);
    expect(svc.skills()).toHaveLength(1);
    const raw = localStorage.getItem('skills-catalog:skills:v1');
    expect(raw).toContain('tdd-workflow');
  });

  it('add lança erro em nome duplicado', () => {
    const svc = TestBed.inject(SkillService);
    svc.add(sample({ name: 'duplicate' }));
    expect(() => svc.add(sample({ name: 'duplicate' }))).toThrowError(
      /already exists/,
    );
  });

  it('update seta updatedAt e aplica patch', () => {
    const svc = TestBed.inject(SkillService);
    const skill = svc.add(sample());
    svc.update(skill.id, { description: 'Nova desc' });
    const updated = svc.skills().find((s) => s.id === skill.id)!;
    expect(updated.description).toBe('Nova desc');
    expect(updated.updatedAt).toBeGreaterThan(0);
  });

  it('remove apaga e persiste', () => {
    const svc = TestBed.inject(SkillService);
    const skill = svc.add(sample());
    svc.remove(skill.id);
    expect(svc.skills()).toHaveLength(0);
  });

  it('allTags retorna union dedup ordenada', () => {
    const svc = TestBed.inject(SkillService);
    svc.add(sample({ name: 'a', tags: ['z', 'a'] }));
    svc.add(sample({ name: 'b', tags: ['a', 'm'] }));
    expect(svc.allTags()).toEqual(['a', 'm', 'z']);
  });

  it('filtered aplica searchTerm em name OU description', () => {
    const svc = TestBed.inject(SkillService);
    svc.add(sample({ name: 'tdd', description: 'foo' }));
    svc.add(sample({ name: 'debug', description: 'bar baz' }));
    svc.setSearchTerm('baz');
    expect(svc.filtered()).toHaveLength(1);
    expect(svc.filtered()[0].name).toBe('debug');
  });

  it('filtered aplica activeTags em AND', () => {
    const svc = TestBed.inject(SkillService);
    svc.add(sample({ name: 'a', tags: ['x', 'y'] }));
    svc.add(sample({ name: 'b', tags: ['x'] }));
    svc.toggleTag('x');
    svc.toggleTag('y');
    expect(svc.filtered()).toHaveLength(1);
    expect(svc.filtered()[0].name).toBe('a');
  });

  it('filtered combina searchTerm e activeTags', () => {
    const svc = TestBed.inject(SkillService);
    svc.add(sample({ name: 'aa', tags: ['x'] }));
    svc.add(sample({ name: 'ab', tags: ['x'] }));
    svc.add(sample({ name: 'ac', tags: ['y'] }));
    svc.setSearchTerm('aa');
    svc.toggleTag('x');
    expect(svc.filtered()).toHaveLength(1);
    expect(svc.filtered()[0].name).toBe('aa');
  });

  it('clearFilters reseta search e tags', () => {
    const svc = TestBed.inject(SkillService);
    svc.add(sample());
    svc.setSearchTerm('foo');
    svc.toggleTag('process');
    svc.clearFilters();
    expect(svc.searchTerm()).toBe('');
    expect(svc.activeTags()).toEqual([]);
  });

  it('load tolera JSON inválido e volta lista vazia', () => {
    localStorage.setItem('skills-catalog:skills:v1', 'not-json');
    const svc = TestBed.inject(SkillService);
    expect(svc.skills()).toEqual([]);
  });
});
