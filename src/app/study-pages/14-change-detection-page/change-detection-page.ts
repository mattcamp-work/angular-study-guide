import { Component } from '@angular/core';
import { Card } from 'primeng/card';

@Component({
  selector: 'app-change-detection-page',
  standalone: true,
  imports: [Card],
  templateUrl: './change-detection-page.html',
  styleUrl: './change-detection-page.scss',
})
export class ChangeDetectionPage {}
