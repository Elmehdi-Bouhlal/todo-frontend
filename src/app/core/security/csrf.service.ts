import { HttpClient, HttpXsrfTokenExtractor } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable, of } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class CsrfService {
  private readonly http = inject(HttpClient);
  private readonly xsrf = inject(HttpXsrfTokenExtractor);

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
    return this.http
      .get(`${environment.backend}/csrf/`, { withCredentials: true })
      .pipe(map(() => void 0));
  }
}
