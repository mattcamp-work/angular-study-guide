import { Component } from '@angular/core';
import { Card } from 'primeng/card';
import { SignalsDemoComponent } from './signals-demo.component';

@Component({
  selector: 'app-signals-page',
  standalone: true,
  imports: [Card, SignalsDemoComponent],
  templateUrl: './signals-page.html',
  styleUrl: './signals-page.scss',
})
export class SignalsPage {}
