import { Component, inject } from '@angular/core';
import { Card } from 'primeng/card';
import { ServiceLayerCatalogService } from './service-layer-catalog.service';

@Component({
  selector: 'app-service-layer-favorites-panel',
  standalone: true,
  imports: [Card],
  templateUrl: './service-layer-favorites-panel.component.html',
  styleUrl: './service-layer-favorites-panel.component.scss',
})
export class ServiceLayerFavoritesPanelComponent {
  protected readonly catalog = inject(ServiceLayerCatalogService);
}
