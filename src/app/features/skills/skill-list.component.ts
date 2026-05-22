// src/app/features/skills/skill-list.component.ts
import { Component, computed, inject, signal } from '@angular/core';
import { SkillService } from '@app/core/skill.service';
import { Skill, SkillInput } from '@app/core/skill.model';
import { AppHeaderComponent } from '@app/shared/app-header.component';
import { DialogComponent } from '@app/shared/dialog.component';
import { EmptyStateComponent } from '@app/shared/empty-state.component';
import { SkillCardComponent } from './skill-card.component';
import { SkillFilterComponent } from './skill-filter.component';
import { SkillFormComponent } from './skill-form.component';

@Component({
  selector: 'app-skill-list',
  standalone: true,
  imports: [
    AppHeaderComponent,
    DialogComponent,
    EmptyStateComponent,
    SkillCardComponent,
    SkillFilterComponent,
    SkillFormComponent,
  ],
  templateUrl: './skill-list.component.html',
})
export class SkillListComponent {
  private readonly service = inject(SkillService);

  protected readonly skills = this.service.skills;
  protected readonly filtered = this.service.filtered;
  protected readonly dialogOpen = signal(false);
  protected readonly editing = signal<Skill | null>(null);
  protected readonly errorMessage = signal<string | null>(null);

  protected readonly hasSkills = computed(() => this.skills().length > 0);
  protected readonly hasResults = computed(() => this.filtered().length > 0);

  protected openCreate(): void {
    this.editing.set(null);
    this.errorMessage.set(null);
    this.dialogOpen.set(true);
  }

  protected openEdit(id: string): void {
    const s = this.skills().find((x) => x.id === id);
    if (s) {
      this.editing.set(s);
      this.errorMessage.set(null);
      this.dialogOpen.set(true);
    }
  }

  protected closeDialog(): void {
    this.dialogOpen.set(false);
    this.editing.set(null);
    this.errorMessage.set(null);
  }

  protected handleSave(input: SkillInput): void {
    try {
      const editing = this.editing();
      if (editing) {
        this.service.update(editing.id, input);
      } else {
        this.service.add(input);
      }
      this.closeDialog();
    } catch (err) {
      this.errorMessage.set((err as Error).message);
    }
  }

  protected handleDelete(id: string): void {
    const s = this.skills().find((x) => x.id === id);
    if (s && confirm(`Excluir a skill "${s.name}"?`)) {
      this.service.remove(id);
    }
  }

  protected handleTagClick(tag: string): void {
    this.service.toggleTag(tag);
  }

  protected clearFilters(): void {
    this.service.clearFilters();
  }
}
