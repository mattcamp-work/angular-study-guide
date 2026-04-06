import { Component, inject } from '@angular/core';
import { Button } from 'primeng/button';
import { Card } from 'primeng/card';
import { ServiceLayerCatalogService } from './service-layer-catalog.service';

@Component({
  selector: 'app-service-layer-catalog-panel',
  standalone: true,
  imports: [Button, Card],
  templateUrl: './service-layer-catalog-panel.component.html',
  styleUrl: './service-layer-catalog-panel.component.scss',
})
export class ServiceLayerCatalogPanelComponent {
  protected readonly catalog = inject(ServiceLayerCatalogService);

  protected toggleFavorite(productId: string): void {
    this.catalog.toggleFavorite(productId);
  }
}
