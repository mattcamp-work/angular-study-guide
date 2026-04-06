import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Button } from 'primeng/button';
import { Card } from 'primeng/card';

@Component({
  selector: 'app-forms-page',
  standalone: true,
  imports: [ReactiveFormsModule, Button, Card],
  templateUrl: './forms-page.html',
  styleUrl: './forms-page.scss',
})
export class FormsPage {
  private readonly fb = inject(FormBuilder);

  protected readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
  });

  /** After first submit click, show errors even if fields were not blurred. */
  protected readonly submitAttempted = signal(false);

  protected readonly submitting = signal(false);
  protected readonly submitted = signal(false);

  protected showErrors(control: 'name' | 'email'): boolean {
    const c = this.form.controls[control];
    return (c.touched || this.submitAttempted()) && c.invalid;
  }

  protected submit(): void {
    this.submitAttempted.set(true);
    if (this.form.invalid || this.submitted()) {
      return;
    }
    this.submitting.set(true);
    window.setTimeout(() => {
      this.submitting.set(false);
      this.submitted.set(true);
    }, 900);
  }

  protected resetDemo(): void {
    this.submitted.set(false);
    this.submitAttempted.set(false);
    this.form.reset();
  }
}
