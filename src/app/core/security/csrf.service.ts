import { HttpClient, HttpXsrfTokenExtractor } from '@angular/common/http';

import { inject, Injectable } from '@angular/core';

import { finalize, map, Observable, of, shareReplay } from 'rxjs';

import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class CsrfService {
  private readonly http = inject(HttpClient);
  private readonly xsrf = inject(HttpXsrfTokenExtractor);

  private pendingRequest$: Observable<void> | null = null;

  getToken(): string | null {
    return this.xsrf.getToken();
  }

  initialize(): Observable<void> {
    if (this.getToken()) {
      return of(void 0);
    }

    return this.refresh();
  }

  refresh(): Observable<void> {
    if (this.pendingRequest$) {
      return this.pendingRequest$;
    }

    this.pendingRequest$ = this.http
      .get(`${environment.backend}/csrf/`, {
        withCredentials: true,
      })
      .pipe(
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
