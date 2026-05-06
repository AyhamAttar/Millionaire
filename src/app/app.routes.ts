import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { MainComponent } from './pages/main/main.component';
import { ErrorComponent } from './pages/error/error.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    title: 'Home Page',
  },
  {
    path: 'home',
    component: HomeComponent,
    title: 'Home Page',
  },
  {
    path: 'main',
    title: 'Main Page',
    children:  [
      {
        path: '',
        loadComponent: () => import('./pages/main/main.component').then(m => MainComponent),
      },
      {
        path: ':id',
        loadComponent: () => import('./pages/main/main.component').then(m => MainComponent),
      },
    ],
  },
  {
    path: '**',
    loadComponent: () => import('./pages/error/error.component').then(m => ErrorComponent)
  },
];
