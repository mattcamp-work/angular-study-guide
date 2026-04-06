import { Component, signal } from '@angular/core';
import { Card } from 'primeng/card';

@Component({
  selector: 'app-template-binding-demo',
  standalone: true,
  imports: [Card],
  templateUrl: './template-binding-demo.component.html',
  styleUrl: './template-binding-demo.component.scss',
})
export class TemplateBindingDemoComponent {
  protected readonly interpolationSnippet = '{{ label() }}';

  /** Shown with {{ }} — interpolation. */
  protected readonly label = signal('Angular');

  /** Toggled by the button via (click) — component state, read with property bindings. */
  protected readonly highlight = signal(false);

  /** Bound to [src] — property binding to a literal (no network). */
  protected readonly imageSrc =
    'data:image/svg+xml,' +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="48">' +
        '<rect fill="#334155" width="120" height="48" rx="6"/>' +
        '<text x="60" y="30" text-anchor="middle" fill="#f8fafc" font-size="13" font-family="system-ui,sans-serif">Demo</text>' +
        '</svg>',
    );

  protected onLabelInput(event: Event): void {
    const v = (event.target as HTMLInputElement).value;
    this.label.set(v);
  }

  protected toggleHighlight(): void {
    this.highlight.update((v) => !v);
  }
}
