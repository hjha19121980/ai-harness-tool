import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: "", pathMatch: "full", redirectTo: "source" },
  {
    path: 'login',
    title: 'Sign in',
    loadComponent: () => import('./pages/login').then((m) => m.LoginPage),
  },
  {
    path: '',
    loadComponent: () => import('./layout/shell').then((m) => m.Shell),
    children: [
      {
        path: 'source',
        pathMatch: 'full',
        title: 'Source · Rapid Prototype',
        loadComponent: () => import('./pages/source').then((m) => m.SourcePage),
      },
      {
        path: 'source/:type',
        title: 'Source · Rapid Prototype',
        loadComponent: () => import('./pages/source').then((m) => m.SourcePage),
      },
      {
        path: 'tech-stack',
        title: 'Tech stack · Rapid Prototype',
        loadComponent: () => import('./pages/tech-stack').then((m) => m.TechStackPage),
      },
      {
        path: 'project',
        title: 'Project · Rapid Prototype',
        loadComponent: () => import('./pages/project').then((m) => m.ProjectPage),
      },
      {
        path: 'build',
        title: 'Build · Rapid Prototype',
        loadComponent: () => import('./pages/build').then((m) => m.BuildPage),
      },
      {
        path: 'refine',
        title: 'Refine · Rapid Prototype',
        loadComponent: () => import('./pages/refine').then((m) => m.RefinePage),
      },
    ],
  },
  { path: '**', redirectTo: 'source' },
];
