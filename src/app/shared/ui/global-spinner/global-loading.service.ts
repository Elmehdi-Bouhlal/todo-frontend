import { computed, Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class GlobalLoadingService {
  private readonly pending = signal(0);

  readonly loading = computed(() => this.pending() > 0);

  async track<T>(operation: () => Promise<T>): Promise<T> {
    this.pending.update((count) => count + 1);

    try {
      return await operation();
    } finally {
      this.pending.update((count) => count - 1);
    }
  }
}
