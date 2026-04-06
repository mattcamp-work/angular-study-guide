import { Type } from '@angular/core';
import { Routes } from '@angular/router';

export interface StudyPageEntry {
  path: string;
  label: string;
  group: string;
  load: () => Promise<Type<unknown>>;
}

/** Single source for route lazy loaders and nav labels (`group` reserved for future use; rail is flat). */
export const STUDY_PAGES: StudyPageEntry[] = [
  {
    path: '',
    label: 'Home',
    group: 'Overview',
    load: () => import('../study-pages/01-home-page/home-page').then((m) => m.HomePage),
  },
  {
    path: 'mental-model',
    label: 'Mental model',
    group: 'Components & templates',
    load: () =>
      import('../study-pages/02-mental-model-page/mental-model-page').then((m) => m.MentalModelPage),
  },
  {
    path: 'parent-child',
    label: 'Parent / child',
    group: 'Components & templates',
    load: () =>
      import('../study-pages/03-parent-child-page/parent-child-page').then((m) => m.ParentChildPage),
  },
  {
    path: 'child-parent-events',
    label: 'Child → parent events',
    group: 'Components & templates',
    load: () =>
      import('../study-pages/04-child-parent-events-page/child-parent-events-page').then(
        (m) => m.ChildParentEventsPage,
      ),
  },
  {
    path: 'template-binding',
    label: 'Template binding',
    group: 'Components & templates',
    load: () =>
      import('../study-pages/05-template-binding-page/template-binding-page').then(
        (m) => m.TemplateBindingPage,
      ),
  },
  {
    path: 'signals',
    label: 'Signals',
    group: 'State & async',
    load: () => import('../study-pages/06-signals-page/signals-page').then((m) => m.SignalsPage),
  },
  {
    path: 'service-layer',
    label: 'Service layer',
    group: 'State & async',
    load: () =>
      import('../study-pages/07-service-layer-page/service-layer-page').then((m) => m.ServiceLayerPage),
  },
  {
    path: 'rxjs-async',
    label: 'RxJS & async',
    group: 'State & async',
    load: () => import('../study-pages/08-rxjs-async-page/rxjs-async-page').then((m) => m.RxjsAsyncPage),
  },
  {
    path: 'signals-async',
    label: 'Signals & async',
    group: 'State & async',
    load: () =>
      import('../study-pages/09-signals-async-page/signals-async-page').then((m) => m.SignalsAsyncPage),
  },
  {
    path: 'container-presentational',
    label: 'Container / presentational',
    group: 'Patterns & UI',
    load: () =>
      import('../study-pages/10-container-presentational-page/container-presentational-page').then(
        (m) => m.ContainerPresentationalPage,
      ),
  },
  {
    path: 'forms',
    label: 'Forms',
    group: 'Patterns & UI',
    load: () => import('../study-pages/11-forms-page/forms-page').then((m) => m.FormsPage),
  },
  {
    path: 'ui-states',
    label: 'UI states',
    group: 'Patterns & UI',
    load: () => import('../study-pages/12-ui-states-page/ui-states-page').then((m) => m.UiStatesPage),
  },
  {
    path: 'integration-concerns',
    label: 'Integration concerns',
    group: 'Patterns & UI',
    load: () =>
      import('../study-pages/13-integration-concerns-page/integration-concerns-page').then(
        (m) => m.IntegrationConcernsPage,
      ),
  },
  {
    path: 'change-detection',
    label: 'Change detection',
    group: 'Patterns & UI',
    load: () =>
      import('../study-pages/14-change-detection-page/change-detection-page').then(
        (m) => m.ChangeDetectionPage,
      ),
  },
  {
    path: 'interview-cheat-sheet',
    label: 'Interview cheat sheet',
    group: 'Reference',
    load: () =>
      import('../study-pages/15-interview-cheat-sheet-page/interview-cheat-sheet-page').then(
        (m) => m.InterviewCheatSheetPage,
      ),
  },
];

export const studyPageRoutes: Routes = STUDY_PAGES.map((p) => ({
  path: p.path,
  loadComponent: p.load,
}));
