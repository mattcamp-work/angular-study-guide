import { Component, input } from '@angular/core';
import { Card } from 'primeng/card';
import type { DemoUser } from './demo-user.model';

@Component({
  selector: 'app-parent-child-profile-child',
  standalone: true,
  imports: [Card],
  templateUrl: './parent-child-profile-child.html',
  styleUrl: './parent-child-profile-child.scss',
})
export class ParentChildProfileChild {
  /** Data flows one way: parent pushes a user snapshot into the child. */
  readonly user = input.required<DemoUser>();
}
