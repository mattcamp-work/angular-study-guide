import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Subject } from 'rxjs';
import { startWith, switchMap } from 'rxjs';
import { Button } from 'primeng/button';
import { Card } from 'primeng/card';
import { RxjsAsyncDemoService } from './rxjs-async-demo.service';

@Component({
  selector: 'app-rxjs-async-page',
  standalone: true,
  imports: [AsyncPipe, Button, Card],
  providers: [RxjsAsyncDemoService],
  templateUrl: './rxjs-async-page.html',
  styleUrl: './rxjs-async-page.scss',
})
export class RxjsAsyncPage {
  private readonly api = inject(RxjsAsyncDemoService);
  private readonly reload$ = new Subject<void>();

  /**
   * Single stream for the template: each reload runs `fetchItems$` again.
   * `async` completes the subscription lifecycle for this route.
   */
  protected readonly uiState$ = this.reload$.pipe(
    startWith(undefined),
    switchMap(() => this.api.fetchItems$()),
  );

  protected reload(): void {
    this.reload$.next();
  }

  protected reloadWithFailure(): void {
    this.api.armFailureForNextFetch();
    this.reload$.next();
  }
}
