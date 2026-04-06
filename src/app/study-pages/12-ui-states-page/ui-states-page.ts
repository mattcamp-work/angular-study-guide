import { Component, signal } from '@angular/core';
import { Button } from 'primeng/button';
import { Card } from 'primeng/card';

export type UiStatesDemoPhase = 'loading' | 'empty' | 'error' | 'success';

@Component({
  selector: 'app-ui-states-page',
  standalone: true,
  imports: [Button, Card],
  templateUrl: './ui-states-page.html',
  styleUrl: './ui-states-page.scss',
})
export class UiStatesPage {
  /** Faking what your data-fetch layer would tell the template. */
  protected readonly phase = signal<UiStatesDemoPhase>('empty');

  /** Shown only in the success branch — the “happy path” payload. */
  protected readonly rows = [
    { id: 'inv-1042', label: 'Invoice #1042', amount: '$120.00', status: 'Paid' },
    { id: 'inv-1043', label: 'Invoice #1043', amount: '$86.40', status: 'Open' },
  ] as const;

  protected setPhase(next: UiStatesDemoPhase): void {
    this.phase.set(next);
  }
}
