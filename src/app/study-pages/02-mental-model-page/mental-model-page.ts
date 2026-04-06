import { Component, inject } from '@angular/core';
import { Button } from 'primeng/button';
import { Card } from 'primeng/card';
import { MentalModelDemoService } from './mental-model-demo.service';

@Component({
  selector: 'app-mental-model-page',
  standalone: true,
  imports: [Button, Card],
  providers: [MentalModelDemoService],
  templateUrl: './mental-model-page.html',
  styleUrl: './mental-model-page.scss',
})
export class MentalModelPage {
  protected readonly demo = inject(MentalModelDemoService);

  protected onDemoClick(): void {
    this.demo.simulateApiAfterUserAction();
  }
}
