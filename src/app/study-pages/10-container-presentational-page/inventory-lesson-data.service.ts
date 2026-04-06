import { Injectable, signal } from '@angular/core';
import type { InventoryLessonItem } from './inventory-lesson.model';

const MOCK: InventoryLessonItem[] = [
  {
    id: 'inv-1',
    title: 'Carbon frame 54cm',
    sku: 'CF-54-BLK',
    note: 'For demo only—container loads this from a service.',
  },
  {
    id: 'inv-2',
    title: 'Tubeless wheelset',
    sku: 'TW-700',
    note: 'Pair; includes valves.',
  },
  {
    id: 'inv-3',
    title: 'Cycling computer mount',
    sku: 'CM-GPS',
    note: 'Fits 31.8mm bars.',
  },
];

/**
 * Stand-in for HttpClient — only the container should talk to this.
 */
@Injectable()
export class InventoryLessonDataService {
  private readonly source = signal<InventoryLessonItem[]>([]);

  readonly items = this.source.asReadonly();

  load(): void {
    window.setTimeout(() => {
      this.source.set([...MOCK]);
    }, 280);
  }
}
