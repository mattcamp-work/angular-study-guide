import { Component } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { PanelMenu } from 'primeng/panelmenu';
import { STUDY_PAGES } from '../../../shared/study-navigation';

function buildPanelMenuModel(): MenuItem[] {
  const byGroup = new Map<string, MenuItem[]>();
  for (const page of STUDY_PAGES) {
    const leaf: MenuItem = {
      label: page.label,
      routerLink: page.path === '' ? '/' : `/${page.path}`,
      routerLinkActiveOptions: page.path === '' ? { exact: true } : { exact: false },
    };
    const list = byGroup.get(page.group) ?? [];
    list.push(leaf);
    byGroup.set(page.group, list);
  }
  return [...byGroup.entries()].map(([label, items]) => ({ label, items }));
}

@Component({
  selector: 'app-left-rail',
  standalone: true,
  imports: [PanelMenu],
  templateUrl: './app-left-rail.component.html',
  styleUrl: './app-left-rail.component.scss',
})
export class AppLeftRailComponent {
  readonly menuModel: MenuItem[] = buildPanelMenuModel();
}
