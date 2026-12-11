import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, switchMap, throwError } from 'rxjs';
import { CsrfService } from '../security/csrf.service';
import { environment } from '../../../environments/environment';

export const csrfRecoveryInterceptor: HttpInterceptorFn = (req, next) => {
  const csrfService = inject(CsrfService);
  const authBase = `${environment.backend.replace(/\/$/, '')}/_allauth/browser/v1/`;
  const isBackendRequest = req.url === environment.graphqlUrl || req.url.startsWith(authBase);
  if (!isBackendRequest) return next(req);

  const credentialed = req.clone({ withCredentials: true });
  if (['GET', 'HEAD', 'OPTIONS', 'TRACE'].includes(req.method.toUpperCase())) {
    return next(credentialed);
  }

  const sendRequest = () => {
    const token = csrfService.getToken();
    if (!token) return throwError(() => new Error('CSRF token is missing'));
    return next(credentialed.clone({ setHeaders: { 'X-CSRFToken': token } }));
  };

  return csrfService.initialize().pipe(
    switchMap(() => sendRequest().pipe(
      catchError((error: unknown) => {
        if (!(error instanceof HttpErrorResponse && error.status === 403 &&
              error.error?.code === 'CSRF_FAILED')) {
          return throwError(() => error);
        }
        // Retry only a confirmed CSRF rejection, not arbitrary failed mutations.
        return csrfService.refresh().pipe(switchMap(() => sendRequest()));
      }),
    )),
  );
};
