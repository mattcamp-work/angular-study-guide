import { Component } from '@angular/core';
import { Card } from 'primeng/card';

@Component({
  selector: 'app-container-presentational-page',
  standalone: true,
  imports: [Card],
  templateUrl: './container-presentational-page.html',
  styleUrl: './container-presentational-page.scss',
})
export class ContainerPresentationalPage {}
