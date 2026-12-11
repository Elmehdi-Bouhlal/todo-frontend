import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { catchError, firstValueFrom, map, of, throwError, type Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { CsrfService } from '../../../core/security/csrf.service';
import type { LoginInput, RegisterInput } from '../models/register.model';
import type { AuthUser, MeQueryResult } from '../models/user.model';
import type { AllauthResponse, AuthOutcome } from '../models/allauth.model';
import { ME_QUERY } from './auth.queries';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly apollo = inject(Apollo);
  private readonly http = inject(HttpClient);
  private readonly csrf = inject(CsrfService);
  private readonly base = `${environment.backend.replace(/\/$/, '')}/_allauth/browser/v1/auth`;

  private authResponse(request: Observable<AllauthResponse>): Observable<AuthOutcome> {
    return request.pipe(
      catchError((error: unknown) => {
        // A 401 with an allauth response describes an unauthenticated/pending session.
        if (error instanceof HttpErrorResponse && error.status === 401 &&
            error.error?.status === 401 && error.error?.meta?.is_authenticated === false) {
          return of(error.error as AllauthResponse);
        }
        return throwError(() => error);
      }),
      map((response) => {
        if (response.meta?.is_authenticated === true) return 'authenticated';
        if (response.meta?.is_authenticated !== false) {
          throw new Error('Unexpected authentication response.');
        }
        if (response.data?.flows?.some((flow) => flow.id === 'verify_email' && flow.is_pending)) {
          return 'verify_email';
        }
        return 'guest';
      }),
    );
  }

  register(input: RegisterInput): Observable<AuthOutcome> {
    return this.authResponse(this.http.post<AllauthResponse>(`${this.base}/signup`, input));
  }

  login(input: LoginInput): Observable<AuthOutcome> {
    return this.authResponse(this.http.post<AllauthResponse>(`${this.base}/login`, input));
  }

  verifyEmail(code: string): Observable<AuthOutcome> {
    return this.authResponse(this.http.post<AllauthResponse>(`${this.base}/email/verify`, {
      key: code.trim().toUpperCase(),
    }));
  }

  getSession(): Observable<AuthOutcome> {
    return this.authResponse(this.http.get<AllauthResponse>(`${this.base}/session`));
  }

  logout(): Observable<boolean> {
    return this.authResponse(this.http.delete<AllauthResponse>(`${this.base}/session`)).pipe(
      map((outcome) => outcome === 'guest'),
    );
  }

  getCurrentUser(): Observable<AuthUser | null> {
    return this.apollo.query<MeQueryResult>({
      query: ME_QUERY,
      fetchPolicy: 'no-cache',
    }).pipe(map(({ data }) => data?.me ?? null));
  }

  async loginWithGoogle(): Promise<void> {
    await firstValueFrom(this.csrf.refresh());
    const token = this.csrf.getToken();
    if (!token) throw new Error('CSRF token is missing.');

    // OAuth requires a browser navigation, not an AJAX request.
    const form = document.createElement('form');
    form.method = 'POST';
    form.action = `${this.base}/provider/redirect`;
    const fields = {
      provider: 'google',
      process: 'login',
      callback_url: new URL('/dashboard?auth=google', window.location.origin).href,
      csrfmiddlewaretoken: token,
    };
    for (const [name, value] of Object.entries(fields)) {
      const input = document.createElement('input');
      input.type = 'hidden';
      input.name = name;
      input.value = value;
      form.appendChild(input);
    }
    document.body.appendChild(form);
    form.submit();
  }
}
