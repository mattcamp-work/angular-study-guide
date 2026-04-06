import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { Card } from 'primeng/card';
import { InventoryLessonDataService } from './inventory-lesson-data.service';
import { InventoryDetailPresentationalComponent } from './inventory-detail-presentational.component';
import { InventoryListPresentationalComponent } from './inventory-list-presentational.component';

@Component({
  selector: 'app-inventory-container',
  standalone: true,
  imports: [Card, InventoryListPresentationalComponent, InventoryDetailPresentationalComponent],
  providers: [InventoryLessonDataService],
  templateUrl: './inventory-container.component.html',
  styleUrl: './inventory-container.component.scss',
})
export class InventoryContainerComponent implements OnInit {
  protected readonly data = inject(InventoryLessonDataService);

  protected readonly selectedId = signal<string | null>(null);

  protected readonly selectedItem = computed(() => {
    const id = this.selectedId();
    if (!id) return null;
    return this.data.items().find((row) => row.id === id) ?? null;
  });

  ngOnInit(): void {
    this.data.load();
  }

  protected onRowPicked(id: string): void {
    this.selectedId.set(id);
  }
}
