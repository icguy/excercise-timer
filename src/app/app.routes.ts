import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'list', pathMatch: 'full' },
  { path: 'list', loadComponent: () => import('./pages/list/list.component').then(m => m.ListComponent) },
  { path: 'play/:id', loadComponent: () => import('./pages/play/play.component').then(m => m.PlayComponent) }
];
