import { Routes } from '@angular/router';
import { AppShellComponent } from './shell/app-shell.component';
import { studyPageRoutes } from './shared/study-navigation';

export const routes: Routes = [
  {
    path: '',
    component: AppShellComponent,
    children: studyPageRoutes,
  },
];
