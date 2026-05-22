import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'bookmarks',
    loadComponent: () =>
      import('./features/bookmarks/bookmark-list.component').then((m) => m.BookmarkListComponent),
  },
  { path: '', pathMatch: 'full', redirectTo: 'bookmarks' },
  { path: '**', redirectTo: 'bookmarks' },
];
