import { Component, computed, signal } from '@angular/core';
import { Button } from 'primeng/button';
import { Card } from 'primeng/card';
import { DEMO_USERS } from './demo-user.model';
import { ParentChildProfileChild } from './parent-child-profile-child';

@Component({
  selector: 'app-parent-child-page',
  standalone: true,
  imports: [Button, Card, ParentChildProfileChild],
  templateUrl: './parent-child-page.html',
  styleUrl: './parent-child-page.scss',
})
export class ParentChildPage {
  /** Source of truth stays in the parent; the child never mutates this list. */
  protected readonly users = DEMO_USERS;

  protected readonly selectedUserId = signal(DEMO_USERS[0].id);

  protected readonly selectedUser = computed(
    () => this.users.find((u) => u.id === this.selectedUserId()) ?? this.users[0],
  );

  protected selectUser(id: string): void {
    this.selectedUserId.set(id);
  }
}
