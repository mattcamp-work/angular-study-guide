import { Component } from '@angular/core';
import { Card } from 'primeng/card';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [Card],
  templateUrl: './home-page.html',
  styleUrl: './home-page.scss',
})
export class HomePage {}
