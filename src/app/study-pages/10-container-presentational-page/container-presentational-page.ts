import { Component } from '@angular/core';
import { Card } from 'primeng/card';
import { InventoryContainerComponent } from './inventory-container.component';

@Component({
  selector: 'app-container-presentational-page',
  standalone: true,
  imports: [Card, InventoryContainerComponent],
  templateUrl: './container-presentational-page.html',
  styleUrl: './container-presentational-page.scss',
})
export class ContainerPresentationalPage {}
