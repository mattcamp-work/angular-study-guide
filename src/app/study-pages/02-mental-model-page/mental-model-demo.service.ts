import { Injectable, signal } from '@angular/core';

/**
 * Demo-only service for this lesson: simulates an async API after a user action.
 */
@Injectable()
export class MentalModelDemoService {
  private readonly clickCount = signal(0);

  readonly loading = signal(false);
  /** Updated after each simulated API round-trip. */
  readonly lastMessage = signal<string>('Click the button to start.');
  readonly clickCountReadonly = this.clickCount.asReadonly();

  /** Fires a short delay to stand in for a network/API call, then updates state. */
  simulateApiAfterUserAction(): void {
    this.loading.set(true);
    const next = this.clickCount() + 1;
    window.setTimeout(() => {
      this.clickCount.set(next);
      this.lastMessage.set(
        `Request #${next} finished. The view updates because Angular re-renders when this signal changes.`,
      );
      this.loading.set(false);
    }, 450);
  }
}
