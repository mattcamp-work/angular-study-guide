import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Button } from 'primeng/button';
import { Card } from 'primeng/card';
import { SignalsAsyncDemoService } from './signals-async-demo.service';

@Component({
  selector: 'app-signals-async-page',
  standalone: true,
  imports: [Button, Card, RouterLink],
  providers: [SignalsAsyncDemoService],
  templateUrl: './signals-async-page.html',
  styleUrl: './signals-async-page.scss',
})
export class SignalsAsyncPage implements OnInit {
  protected readonly inventory = inject(SignalsAsyncDemoService);

  ngOnInit(): void {
    this.inventory.load();
  }

  protected reload(): void {
    this.inventory.load();
  }

  protected reloadWithError(): void {
    this.inventory.armFailureForNextLoad();
    this.inventory.load();
  }
}
