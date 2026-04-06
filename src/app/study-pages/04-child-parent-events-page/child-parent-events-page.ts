import { JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { Card } from 'primeng/card';
import type { ChildToolbarEventPayload } from './child-event-payload.model';
import { ChildParentToolbarChild } from './child-parent-toolbar-child';

@Component({
  selector: 'app-child-parent-events-page',
  standalone: true,
  imports: [Card, ChildParentToolbarChild, JsonPipe],
  templateUrl: './child-parent-events-page.html',
  styleUrl: './child-parent-events-page.scss',
})
export class ChildParentEventsPage {
  protected readonly status = signal<string>('Nothing from the child yet—use Save or Select below.');

  protected readonly lastPayload = signal<ChildToolbarEventPayload | null>(null);

  protected readonly eventCount = signal(0);

  protected onChildAction(payload: ChildToolbarEventPayload): void {
    this.lastPayload.set(payload);
    this.eventCount.update((n) => n + 1);
    this.status.set(
      `Parent handled “${payload.action}” (event #${this.eventCount()}). Check the payload panel for the exact object.`,
    );
  }
}
