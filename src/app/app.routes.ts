// src/app/app.routes.ts
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'skills',
    loadComponent: () =>
      import('./features/skills/skill-list.component').then(
        (m) => m.SkillListComponent,
      ),
  },
  { path: '', pathMatch: 'full', redirectTo: 'skills' },
  { path: '**', redirectTo: 'skills' },
];
