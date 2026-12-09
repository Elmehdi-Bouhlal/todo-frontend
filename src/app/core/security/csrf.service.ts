import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { finalize, map, Observable, of, shareReplay, tap } from 'rxjs';

import { environment } from '../../../environments/environment';

interface CsrfResponse {
  success: boolean;
  csrfToken: string;
}

@Injectable({ providedIn: 'root' })
export class CsrfService {
  private readonly http = inject(HttpClient);

  private token: string | null = null;
  private pendingRequest$: Observable<void> | null = null;

  getToken(): string | null {
    return this.token;
  }

  initialize(): Observable<void> {
    if (this.token) {
      return of(void 0);
    }

    return this.refresh();
  }

  refresh(): Observable<void> {
    if (this.pendingRequest$) {
      return this.pendingRequest$;
    }

    this.pendingRequest$ = this.http
      .get<CsrfResponse>(`${environment.backend}/csrf/`, {
        withCredentials: true,
      })
      .pipe(
        tap((response) => {
          if (!response.csrfToken) {
            throw new Error('CSRF token missing from backend response');
          }

          this.token = response.csrfToken;
        }),
        map(() => void 0),
        finalize(() => {
          this.pendingRequest$ = null;
        }),
        shareReplay({
          bufferSize: 1,
          refCount: false,
        }),
      );

    return this.pendingRequest$;
  }
}
