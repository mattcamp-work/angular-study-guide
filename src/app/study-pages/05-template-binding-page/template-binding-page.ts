import { Component } from '@angular/core';
import { Card } from 'primeng/card';
import { TemplateBindingDemoComponent } from './template-binding-demo.component';

@Component({
  selector: 'app-template-binding-page',
  standalone: true,
  imports: [Card, TemplateBindingDemoComponent],
  templateUrl: './template-binding-page.html',
  styleUrl: './template-binding-page.scss',
})
export class TemplateBindingPage {
  /** Literal snippets for docs (keeps Angular from parsing `{{` in the template source). */
  protected readonly syntaxInterpolation = '{{ expression }}';
  protected readonly syntaxProperty = '[prop]="expr"';
  protected readonly syntaxEvent = '(event)="handler($event)"';
}
