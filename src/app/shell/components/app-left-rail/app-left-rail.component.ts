import { Component } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { Menu } from 'primeng/menu';
import { STUDY_PAGES } from '../../../shared/study-navigation';

/** Single flat list: lesson order matches `STUDY_PAGES` (group labels are unused here). */
function buildFlatMenuModel(): MenuItem[] {
  return STUDY_PAGES.map((page) => ({
    label: page.label,
    routerLink: page.path === '' ? '/' : `/${page.path}`,
    routerLinkActiveOptions: page.path === '' ? { exact: true } : { exact: false },
  }));
}

@Component({
  selector: 'app-left-rail',
  standalone: true,
  imports: [Menu],
  templateUrl: './app-left-rail.component.html',
  styleUrl: './app-left-rail.component.scss',
})
export class AppLeftRailComponent {
  readonly menuModel: MenuItem[] = buildFlatMenuModel();
}
