// src/app/features/skills/skill-form.component.ts
import { Component, computed, effect, input, output, signal, untracked } from '@angular/core';
import { Skill, SkillInput, isValidSkillName, isValidSourceUrl } from '@app/core/skill.model';

@Component({
  selector: 'app-skill-form',
  standalone: true,
  template: `
    <form data-testid="form" class="space-y-3" (submit)="onSubmit($event)">
      <div>
        <label for="skill-name" class="block text-xs font-medium text-gray-700">
          name (kebab-case)
        </label>
        <input
          id="skill-name"
          data-testid="name"
          type="text"
          name="name"
          maxlength="60"
          placeholder="ex: tdd-workflow"
          [value]="name()"
          (input)="name.set(asValue($event))"
          class="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 font-mono text-sm focus:border-indigo-500 focus:outline-none"
        />
        @if (name().length > 0 && !nameValid()) {
          <p class="mt-1 text-xs text-red-600">
            name deve ser kebab-case (a-z, 0-9, hifens), 2–60 chars
          </p>
        }
      </div>

      <div>
        <label for="skill-description" class="block text-xs font-medium text-gray-700">
          description
        </label>
        <input
          id="skill-description"
          data-testid="description"
          type="text"
          name="description"
          maxlength="200"
          [value]="description()"
          (input)="description.set(asValue($event))"
          class="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
        />
      </div>

      <div>
        <label for="skill-content" class="block text-xs font-medium text-gray-700">
          content (opcional, markdown)
        </label>
        <textarea
          id="skill-content"
          data-testid="content"
          name="content"
          rows="4"
          [value]="content()"
          (input)="content.set(asValue($event))"
          class="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 font-mono text-xs focus:border-indigo-500 focus:outline-none"
        ></textarea>
      </div>

      <div>
        <label for="skill-source" class="block text-xs font-medium text-gray-700">
          sourceUrl (opcional)
        </label>
        <input
          id="skill-source"
          data-testid="sourceUrl"
          type="url"
          name="sourceUrl"
          placeholder="https://..."
          [value]="sourceUrl()"
          (input)="sourceUrl.set(asValue($event))"
          class="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
        />
        @if (sourceUrl().length > 0 && !urlValid()) {
          <p class="mt-1 text-xs text-red-600">URL deve iniciar com http(s)://</p>
        }
      </div>

      <div>
        <label for="skill-tags" class="block text-xs font-medium text-gray-700">
          Tags (separadas por vírgula)
        </label>
        <input
          id="skill-tags"
          data-testid="tags"
          type="text"
          name="tags"
          [value]="tagsInput()"
          (input)="tagsInput.set(asValue($event))"
          class="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
        />
      </div>

      <div class="flex justify-end gap-2 pt-1">
        <button
          type="button"
          data-testid="cancel"
          (click)="cancelled.emit()"
          class="rounded-md px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-100"
        >
          Cancelar
        </button>
        <button
          type="submit"
          data-testid="submit"
          [disabled]="!isValid()"
          class="rounded-md bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-indigo-300"
        >
          Salvar
        </button>
      </div>
    </form>
  `,
})
export class SkillFormComponent {
  readonly initial = input<Skill | null>(null);
  readonly save = output<SkillInput>();
  readonly cancelled = output<void>();

  protected readonly name = signal('');
  protected readonly description = signal('');
  protected readonly content = signal('');
  protected readonly sourceUrl = signal('');
  protected readonly tagsInput = signal('');

  protected readonly nameValid = computed(() => isValidSkillName(this.name()));
  protected readonly urlValid = computed(() => isValidSourceUrl(this.sourceUrl() || undefined));

  protected readonly isValid = computed(
    () => this.nameValid() && this.description().trim().length > 0 && this.urlValid(),
  );

  constructor() {
    effect(() => {
      const s = this.initial();
      untracked(() => {
        if (s) {
          this.name.set(s.name);
          this.description.set(s.description);
          this.content.set(s.content ?? '');
          this.sourceUrl.set(s.sourceUrl ?? '');
          this.tagsInput.set(s.tags.join(', '));
        } else {
          this.name.set('');
          this.description.set('');
          this.content.set('');
          this.sourceUrl.set('');
          this.tagsInput.set('');
        }
      });
    });
  }

  protected asValue(event: Event): string {
    return (event.target as HTMLInputElement | HTMLTextAreaElement).value;
  }

  protected onSubmit(event: Event): void {
    event.preventDefault();
    if (!this.isValid()) return;
    this.save.emit({
      name: this.name().trim(),
      description: this.description().trim(),
      content: this.content().trim(),
      sourceUrl: this.sourceUrl().trim(),
      tags: this.parseTags(this.tagsInput()),
    });
  }

  private parseTags(raw: string): string[] {
    const seen = new Set<string>();
    return raw
      .split(',')
      .map((t) => t.trim().toLowerCase())
      .filter((t) => t.length > 0)
      .filter((t) => (seen.has(t) ? false : (seen.add(t), true)))
      .slice(0, 10);
  }
}
