import { Component } from '@angular/core';
import { Card } from 'primeng/card';

@Component({
  selector: 'app-child-parent-events-page',
  standalone: true,
  imports: [Card],
  templateUrl: './child-parent-events-page.html',
  styleUrl: './child-parent-events-page.scss',
})
export class ChildParentEventsPage {}
