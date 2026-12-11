import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, firstValueFrom, map, of, throwError, type Observable } from 'rxjs';

import { environment } from '../../../../environments/environment';
import { CsrfService } from '../../../core/security/csrf.service';
import type { LoginInput, RegisterInput } from '../models/register.model';
import type { AllauthResponse, AuthResult } from '../models/allauth.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly csrf = inject(CsrfService);

  private readonly base = `${environment.backend.replace(/\/$/, '')}/_allauth/browser/v1/auth`;

  private authResponse(request: Observable<AllauthResponse>): Observable<AuthResult> {
    return request.pipe(
      catchError((error: unknown) => {
        if (
          error instanceof HttpErrorResponse &&
          error.status === 401 &&
          error.error?.status === 401 &&
          error.error?.meta?.is_authenticated === false
        ) {
          return of(error.error as AllauthResponse);
        }

        return throwError(() => error);
      }),

      map((response): AuthResult => {
        if (response.meta?.is_authenticated === true) {
          const user = response.data?.user;

          if (!user) {
            throw new Error('Authenticated user is missing.');
          }

          return {
            outcome: 'authenticated',
            user: {
              id: user.id,
              username: user.username,
              email: user.email ?? '',
            },
          };
        }

        if (response.meta?.is_authenticated !== false) {
          throw new Error('Unexpected authentication response.');
        }

        const pendingVerification = response.data?.flows?.some(
          (flow) => flow.id === 'verify_email' && flow.is_pending,
        );

        return {
          outcome: pendingVerification ? 'verify_email' : 'guest',
          user: null,
        };
      }),
    );
  }

  register(input: RegisterInput): Observable<AuthResult> {
    return this.authResponse(this.http.post<AllauthResponse>(`${this.base}/signup`, input));
  }

  login(input: LoginInput): Observable<AuthResult> {
    return this.authResponse(this.http.post<AllauthResponse>(`${this.base}/login`, input));
  }

  verifyEmail(code: string): Observable<AuthResult> {
    return this.authResponse(
      this.http.post<AllauthResponse>(`${this.base}/email/verify`, {
        key: code.trim().toUpperCase(),
      }),
    );
  }

  getSession(): Observable<AuthResult> {
    return this.authResponse(this.http.get<AllauthResponse>(`${this.base}/session`));
  }

  logout(): Observable<boolean> {
    return this.authResponse(this.http.delete<AllauthResponse>(`${this.base}/session`)).pipe(
      map((result) => result.outcome === 'guest'),
    );
  }

  async loginWithGoogle(): Promise<void> {
    await firstValueFrom(this.csrf.refresh());

    const token = this.csrf.getToken();

    if (!token) {
      throw new Error('CSRF token is missing.');
    }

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
