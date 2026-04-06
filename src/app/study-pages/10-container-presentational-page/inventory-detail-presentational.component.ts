import { Component, input } from '@angular/core';
import { Card } from 'primeng/card';
import type { InventoryLessonItem } from './inventory-lesson.model';

@Component({
  selector: 'app-inventory-detail-presentational',
  standalone: true,
  imports: [Card],
  templateUrl: './inventory-detail-presentational.component.html',
  styleUrl: './inventory-detail-presentational.component.scss',
})
export class InventoryDetailPresentationalComponent {
  readonly item = input<InventoryLessonItem | null>(null);
}
