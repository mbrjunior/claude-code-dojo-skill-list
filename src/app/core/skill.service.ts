// src/app/core/skill.service.ts
import { Injectable, computed, inject, signal } from '@angular/core';
import { Skill, SkillInput } from './skill.model';
import { StorageService } from './storage.service';

const STORAGE_KEY = 'skills-catalog:skills:v1';

@Injectable({ providedIn: 'root' })
export class SkillService {
  private readonly storage = inject(StorageService);
  private readonly state = signal<Skill[]>(this.load());

  readonly searchTerm = signal<string>('');
  readonly activeTags = signal<readonly string[]>([]);

  readonly skills = computed(() =>
    [...this.state()].sort((a, b) => b.createdAt - a.createdAt),
  );

  readonly allTags = computed(() => {
    const set = new Set<string>();
    for (const s of this.state()) for (const t of s.tags) set.add(t);
    return [...set].sort();
  });

  readonly filtered = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    const tags = this.activeTags();
    return this.skills().filter((s) => {
      const matchesTerm =
        !term ||
        s.name.toLowerCase().includes(term) ||
        s.description.toLowerCase().includes(term);
      const matchesTags =
        tags.length === 0 || tags.every((t) => s.tags.includes(t));
      return matchesTerm && matchesTags;
    });
  });

  add(input: SkillInput): Skill {
    if (this.state().some((s) => s.name === input.name)) {
      throw new Error(`Skill name "${input.name}" already exists`);
    }
    const skill: Skill = {
      id: crypto.randomUUID(),
      createdAt: Date.now(),
      ...input,
    };
    this.state.update((list) => [...list, skill]);
    this.persist();
    return skill;
  }

  update(id: string, patch: Partial<SkillInput>): void {
    if (patch.name) {
      const conflict = this.state().some(
        (s) => s.name === patch.name && s.id !== id,
      );
      if (conflict) {
        throw new Error(`Skill name "${patch.name}" already exists`);
      }
    }
    this.state.update((list) =>
      list.map((s) =>
        s.id === id ? { ...s, ...patch, updatedAt: Date.now() } : s,
      ),
    );
    this.persist();
  }

  remove(id: string): void {
    this.state.update((list) => list.filter((s) => s.id !== id));
    this.persist();
  }

  setSearchTerm(term: string): void {
    this.searchTerm.set(term);
  }

  toggleTag(tag: string): void {
    this.activeTags.update((tags) =>
      tags.includes(tag) ? tags.filter((t) => t !== tag) : [...tags, tag],
    );
  }

  clearFilters(): void {
    this.searchTerm.set('');
    this.activeTags.set([]);
  }

  private load(): Skill[] {
    const data = this.storage.read<Skill[]>(STORAGE_KEY);
    return Array.isArray(data) ? data : [];
  }

  private persist(): void {
    this.storage.write(STORAGE_KEY, this.state());
  }
}
