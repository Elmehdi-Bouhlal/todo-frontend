import {
  ApplicationConfig,
  inject,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';

import { provideHttpClient, withInterceptors, withXsrfConfiguration } from '@angular/common/http';

import { provideRouter } from '@angular/router';
import { firstValueFrom } from 'rxjs';

import { routes } from './app.routes';
import { apolloProvider } from './core/graphql/apollo.config';
import { CsrfService } from './core/security/csrf.service';
import { csrfRecoveryInterceptor } from './core/interceptors/csrf-recovery.interceptor';
import { AuthSessionService } from './core/auth/auth-session.service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),

    provideHttpClient(
      withXsrfConfiguration({
        cookieName: 'csrftoken',
        headerName: 'X-CSRFToken',
      }),
      withInterceptors([csrfRecoveryInterceptor]),
    ),

    apolloProvider,

    provideAppInitializer(async () => {
      const csrfService = inject(CsrfService);
      const authSession = inject(AuthSessionService);

      await firstValueFrom(csrfService.initialize());
      await authSession.refresh();
    }),
  ],
};
