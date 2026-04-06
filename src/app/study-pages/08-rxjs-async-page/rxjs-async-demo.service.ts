import { Injectable } from '@angular/core';
import { Observable, catchError, concat, map, of, timer } from 'rxjs';

export type RxjsAsyncUiState =
  | { kind: 'loading' }
  | { kind: 'success'; items: readonly { id: string; label: string }[] }
  | { kind: 'error'; message: string };

const ITEMS: { id: string; label: string }[] = [
  { id: 'a1', label: 'Report: Q3 margins' },
  { id: 'a2', label: 'Report: Active trials' },
];

/**
 * Tiny “API” for the lesson: Observable sequence is explicit and easy to read.
 */
@Injectable()
export class RxjsAsyncDemoService {
  private shouldFailNext = false;

  /** Next `fetchItems$` call throws after the delay (once). */
  armFailureForNextFetch(): void {
    this.shouldFailNext = true;
  }

  /**
   * First value: loading. After a delay: success with mock rows, or a single error object
   * (like mapping a failed HttpClient call).
   */
  fetchItems$(): Observable<RxjsAsyncUiState> {
    return concat(
      of<RxjsAsyncUiState>({ kind: 'loading' }),
      timer(650).pipe(
        map((): RxjsAsyncUiState => {
          if (this.shouldFailNext) {
            this.shouldFailNext = false;
            throw new Error('Demo: 503 from mock inventory service');
          }
          return { kind: 'success', items: ITEMS };
        }),
        catchError((err: unknown) =>
          of<RxjsAsyncUiState>({
            kind: 'error',
            message: err instanceof Error ? err.message : 'Something went wrong',
          }),
        ),
      ),
    );
  }
}
