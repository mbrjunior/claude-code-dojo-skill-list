import { describe, it, expect, beforeEach, vi } from 'vitest';
import { TestBed } from '@angular/core/testing';
import { SkillListComponent } from './skill-list.component';
import { SkillService } from '@app/core/skill.service';

describe('SkillListComponent', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    if (!HTMLDialogElement.prototype.showModal) {
      HTMLDialogElement.prototype.showModal = vi.fn(function (this: HTMLDialogElement) {
        this.setAttribute('open', '');
      });
    }
    if (!HTMLDialogElement.prototype.close) {
      HTMLDialogElement.prototype.close = vi.fn(function (this: HTMLDialogElement) {
        this.removeAttribute('open');
      });
    }
  });

  it('mostra empty-state quando não há skills', () => {
    const fixture = TestBed.createComponent(SkillListComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Nenhuma skill no catálogo');
  });

  it('mostra grid de cards quando há skills', () => {
    const svc = TestBed.inject(SkillService);
    svc.add({ name: 'tdd-flow', description: 'd', tags: [] });
    const fixture = TestBed.createComponent(SkillListComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('app-skill-card')).not.toBeNull();
  });

  it('mostra empty-state de filtros vazios quando filtros não retornam nada', () => {
    const svc = TestBed.inject(SkillService);
    svc.add({ name: 'aa', description: 'd', tags: [] });
    svc.setSearchTerm('zzzzz');
    const fixture = TestBed.createComponent(SkillListComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Nenhuma skill bate com os filtros');
  });
});
