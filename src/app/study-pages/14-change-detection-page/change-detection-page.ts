import { Component, signal } from '@angular/core';
import { Button } from 'primeng/button';
import { Card } from 'primeng/card';
import { ChangeDetectionTickChildComponent } from './change-detection-tick-child.component';

@Component({
  selector: 'app-change-detection-page',
  standalone: true,
  imports: [Button, Card, ChangeDetectionTickChildComponent],
  templateUrl: './change-detection-page.html',
  styleUrl: './change-detection-page.scss',
})
export class ChangeDetectionPage {
  /**
   * Bumping this signal is an explicit state change: the template’s `tick()`
   * read changes, so Angular updates the view predictably.
   */
  protected readonly tick = signal(0);

  protected bump(): void {
    this.tick.update((n) => n + 1);
  }
}
