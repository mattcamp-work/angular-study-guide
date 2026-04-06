import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/**
 * OnPush: Angular can skip re-checking this subtree unless an input changes,
 * something happens inside this component, or a signal read here updates.
 */
@Component({
  selector: 'app-change-detection-tick-child',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template:
    '<p class="rounded-md border border-violet-200 bg-violet-50/60 px-3 py-2 text-sm text-slate-800">' +
    '<span class="font-medium text-violet-900">OnPush child</span> — tick ' +
    '<span class="font-mono font-semibold text-violet-900">{{ tick() }}</span>' +
    '</p>',
})
export class ChangeDetectionTickChildComponent {
  /** Drives updates from the parent without mutating hidden object fields. */
  readonly tick = input.required<number>();
}
