import { Component } from '@angular/core';
import { Card } from 'primeng/card';

@Component({
  selector: 'app-parent-child-page',
  standalone: true,
  imports: [Card],
  templateUrl: './parent-child-page.html',
  styleUrl: './parent-child-page.scss',
})
export class ParentChildPage {}
