import { computed, Injectable, signal } from '@angular/core';
import { defer, finalize, type Observable } from 'rxjs';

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

  trackObservable<T>(operation: () => Observable<T>): Observable<T> {
    return defer(() => {
      this.pending.update((count) => count + 1);

      return defer(operation).pipe(finalize(() => this.pending.update((count) => count - 1)));
    });
  }
}
