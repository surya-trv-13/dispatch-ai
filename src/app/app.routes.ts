import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'driver', loadComponent: () => import('./pages/driver/driver').then((m) => m.Driver) },
  { path: 'trips', loadComponent: () => import('./pages/trips/trips').then((m) => m.Trips) },
];
