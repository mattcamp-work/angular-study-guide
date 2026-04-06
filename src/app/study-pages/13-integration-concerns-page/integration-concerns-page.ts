import { JsonPipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { Button } from 'primeng/button';
import { Card } from 'primeng/card';
import { mapRawProfileToUi } from './integration-profile.mapper';
import type { RawProfileApiPayload } from './integration-profile-api.types';
import { CLEAN_PROFILE_PAYLOAD, MESSY_PROFILE_PAYLOAD } from './integration-profile-samples';

@Component({
  selector: 'app-integration-concerns-page',
  standalone: true,
  imports: [Button, Card, JsonPipe],
  templateUrl: './integration-concerns-page.html',
  styleUrl: './integration-concerns-page.scss',
})
export class IntegrationConcernsPage {
  protected readonly rawPayload = signal<RawProfileApiPayload>(MESSY_PROFILE_PAYLOAD);

  protected readonly mapped = computed(() => mapRawProfileToUi(this.rawPayload()));

  protected useMessySample(): void {
    this.rawPayload.set(MESSY_PROFILE_PAYLOAD);
  }

  protected useCleanSample(): void {
    this.rawPayload.set(CLEAN_PROFILE_PAYLOAD);
  }
}
