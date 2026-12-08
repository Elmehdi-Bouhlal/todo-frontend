import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';

import { inject } from '@angular/core';
import { catchError, switchMap, throwError } from 'rxjs';

import { CsrfService } from '../security/csrf.service';
import { environment } from '../../../environments/environment';

export const csrfRecoveryInterceptor: HttpInterceptorFn = (req, next) => {
  const csrfService = inject(CsrfService);

  const isGraphqlRequest = req.method === 'POST' && req.url === environment.graphqlUrl;

  if (!isGraphqlRequest) {
    return next(req);
  }

  const token = csrfService.getToken();

  const request = req.clone({
    withCredentials: true,
    ...(token ? { setHeaders: { 'X-CSRFToken': token } } : {}),
  });

  return next(request).pipe(
    catchError((error: unknown) => {
      const isCsrfError =
        error instanceof HttpErrorResponse &&
        error.status === 403 &&
        error.error?.code === 'CSRF_FAILED';

      if (!isCsrfError) {
        return throwError(() => error);
      }

      return csrfService.refresh().pipe(
        switchMap(() => {
          const freshToken = csrfService.getToken();

          if (!freshToken) {
            return throwError(() => error);
          }

          return next(
            req.clone({
              withCredentials: true,
              setHeaders: {
                'X-CSRFToken': freshToken,
              },
            }),
          );
        }),
      );
    }),
  );
};
