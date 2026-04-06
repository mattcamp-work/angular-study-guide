import { Injectable, computed, signal } from '@angular/core';
import { getMockProductCatalog, type ServiceLayerDemoProduct } from './service-layer-demo-product.model';

/**
 * Lesson-only catalog: simulates fetching data, then holds shared mutable UI state (favorites)
 * for every component that injects this token under the same provider scope.
 */
@Injectable()
export class ServiceLayerCatalogService {
  readonly loading = signal(false);
  readonly loaded = signal(false);
  readonly products = signal<ServiceLayerDemoProduct[]>([]);

  /** ids user starred — shared across all injectors of this service instance. */
  private readonly favoriteIds = signal<string[]>([]);

  readonly favoriteCount = computed(() => this.favoriteIds().length);

  readonly favorites = computed(() => {
    const idSet = new Set(this.favoriteIds());
    return this.products().filter((p) => idSet.has(p.id));
  });

  /** Simulate HttpClient / gateway — no UI code here. */
  loadCatalog(): void {
    if (this.loaded() || this.loading()) {
      return;
    }
    this.loading.set(true);
    window.setTimeout(() => {
      this.products.set(getMockProductCatalog());
      this.loading.set(false);
      this.loaded.set(true);
    }, 420);
  }

  toggleFavorite(productId: string): void {
    this.favoriteIds.update((ids) =>
      ids.includes(productId) ? ids.filter((id) => id !== productId) : [...ids, productId],
    );
  }

  isFavorite(productId: string): boolean {
    return this.favoriteIds().includes(productId);
  }
}
