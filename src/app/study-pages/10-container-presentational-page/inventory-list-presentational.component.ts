import { Component, input, output } from '@angular/core';
import { Card } from 'primeng/card';
import type { InventoryLessonItem } from './inventory-lesson.model';

@Component({
  selector: 'app-inventory-list-presentational',
  standalone: true,
  imports: [Card],
  templateUrl: './inventory-list-presentational.component.html',
  styleUrl: './inventory-list-presentational.component.scss',
})
export class InventoryListPresentationalComponent {
  readonly items = input.required<InventoryLessonItem[]>();
  readonly selectedId = input<string | null>(null);

  readonly itemSelect = output<string>();

  protected pick(id: string): void {
    this.itemSelect.emit(id);
  }
}
