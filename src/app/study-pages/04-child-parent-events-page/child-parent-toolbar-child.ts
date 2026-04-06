import { Component, output } from '@angular/core';
import { Button } from 'primeng/button';
import { Card } from 'primeng/card';
import type { ChildToolbarEventPayload } from './child-event-payload.model';

@Component({
  selector: 'app-child-parent-toolbar-child',
  standalone: true,
  imports: [Button, Card],
  templateUrl: './child-parent-toolbar-child.html',
  styleUrl: './child-parent-toolbar-child.scss',
})
export class ChildParentToolbarChild {
  /** Parent subscribes in the template with (actionTriggered)="handler($event)". */
  readonly actionTriggered = output<ChildToolbarEventPayload>();

  protected save(): void {
    this.actionTriggered.emit({
      action: 'save',
      context: 'toolbar-child',
      timestamp: new Date().toISOString(),
    });
  }

  protected select(): void {
    this.actionTriggered.emit({
      action: 'select',
      context: 'toolbar-child',
      timestamp: new Date().toISOString(),
    });
  }
}
