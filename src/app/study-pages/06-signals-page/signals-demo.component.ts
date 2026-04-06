import { Component, computed, signal } from '@angular/core';
import { Button } from 'primeng/button';
import { Card } from 'primeng/card';

@Component({
  selector: 'app-signals-demo',
  standalone: true,
  imports: [Button, Card],
  templateUrl: './signals-demo.component.html',
  styleUrl: './signals-demo.component.scss',
})
export class SignalsDemoComponent {
  /** Expand/collapse the main body of the card. */
  protected readonly expanded = signal(false);

  /** Lightweight “tabs” — which inner panel is visible. */
  protected readonly activePanel = signal<'summary' | 'activity'>('summary');

  /** Extra blurb toggled separately from expand/collapse. */
  protected readonly detailsOpen = signal(false);

  /** Derived label — `computed` only re-evaluates when its signal deps change. */
  protected readonly expandLabel = computed(() => (this.expanded() ? 'Collapse' : 'Expand'));

  protected toggleExpanded(): void {
    this.expanded.update((v) => !v);
  }

  protected selectPanel(id: 'summary' | 'activity'): void {
    this.activePanel.set(id);
  }

  protected toggleDetails(): void {
    this.detailsOpen.update((v) => !v);
  }
}
