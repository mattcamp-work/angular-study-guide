import { Component, inject, OnInit } from '@angular/core';
import { Card } from 'primeng/card';
import { ServiceLayerCatalogService } from './service-layer-catalog.service';
import { ServiceLayerCatalogPanelComponent } from './service-layer-catalog-panel.component';
import { ServiceLayerFavoritesPanelComponent } from './service-layer-favorites-panel.component';

@Component({
  selector: 'app-service-layer-page',
  standalone: true,
  imports: [Card, ServiceLayerCatalogPanelComponent, ServiceLayerFavoritesPanelComponent],
  providers: [ServiceLayerCatalogService],
  templateUrl: './service-layer-page.html',
  styleUrl: './service-layer-page.scss',
})
export class ServiceLayerPage implements OnInit {
  protected readonly catalog = inject(ServiceLayerCatalogService);

  ngOnInit(): void {
    this.catalog.loadCatalog();
  }
}
