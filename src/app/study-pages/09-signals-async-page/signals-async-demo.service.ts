import { Injectable, signal } from '@angular/core';

export interface SignalsAsyncRow {
  id: string;
  label: string;
}

const MOCK_ROWS: SignalsAsyncRow[] = [
  { id: 'a1', label: 'Report: Q3 margins' },
  { id: 'a2', label: 'Report: Active trials' },
];

/**
 * Same rough scenario as the RxJS lesson: mock delay, success vs error—
 * but state is explicit signals you set after async work finishes.
 */
@Injectable()
export class SignalsAsyncDemoService {
  /** Start in a loading-shaped state so the first paint is not an empty branch. */
  readonly loading = signal(true);
  readonly data = signal<SignalsAsyncRow[] | null>(null);
  readonly error = signal<string | null>(null);

  private failNext = false;

  armFailureForNextLoad(): void {
    this.failNext = true;
  }

  /** One “request”: flip loading, then assign data or error when the timer completes. */
  load(): void {
    this.error.set(null);
    this.data.set(null);
    this.loading.set(true);

    window.setTimeout(() => {
      if (this.failNext) {
        this.failNext = false;
        this.loading.set(false);
        this.error.set('Demo: 503 from mock inventory service');
        return;
      }
      this.loading.set(false);
      this.data.set([...MOCK_ROWS]);
    }, 650);
  }
}
