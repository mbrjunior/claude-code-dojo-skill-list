// src/app/core/skill.model.ts
export interface Skill {
  id: string;
  name: string;
  description: string;
  content?: string;
  sourceUrl?: string;
  tags: string[];
  createdAt: number;
  updatedAt?: number;
}

export type SkillInput = Omit<Skill, 'id' | 'createdAt' | 'updatedAt'>;

export const SKILL_NAME_PATTERN = /^[a-z][a-z0-9-]*$/;

export function isValidSkillName(name: string): boolean {
  return SKILL_NAME_PATTERN.test(name) && name.length >= 2 && name.length <= 60;
}

export function isValidSourceUrl(url: string | undefined): boolean {
  if (!url) return true;
  return url.startsWith('http://') || url.startsWith('https://');
}
