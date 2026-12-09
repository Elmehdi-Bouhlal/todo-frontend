import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable, of, tap } from 'rxjs';
import { environment } from '../../../environments/environment';

interface CsrfResponse {
  success: boolean;
  csrfToken: string;
}

@Injectable({ providedIn: 'root' })
export class CsrfService {
  private readonly http = inject(HttpClient);

  private token: string | null = null;

  getToken(): string | null {
    return this.token;
  }

  initialize(): Observable<void> {
    if (this.getToken()) {
      return of(void 0);
    }

    return this.refresh();
  }

  refresh(): Observable<void> {
    return this.http
      .get<CsrfResponse>(`${environment.backend}/csrf/`, {
        withCredentials: true,
      })
      .pipe(
        tap((response) => {
          this.token = response.csrfToken;
        }),
        map(() => void 0),
      );
  }
}
