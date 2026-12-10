import { computed, inject, Injectable, signal } from '@angular/core';
import { CombinedGraphQLErrors } from '@apollo/client/errors';
import { firstValueFrom } from 'rxjs';

import { AuthService } from '../../features/auth/data-access/auth.service';
import type { AuthUser } from '../../features/auth/models/user.model';
import type { AuthStatus } from './auth-session.model';
import type { LoginInput, RegisterInput } from '../../features/auth/models/register.model';
import { Apollo } from 'apollo-angular';
import { GlobalLoadingService } from '../../shared/ui/global-spinner/global-loading.service';

@Injectable({ providedIn: 'root' })
export class AuthSessionService {
  private readonly authService = inject(AuthService);
  private readonly apollo = inject(Apollo);
  private readonly globalLoading = inject(GlobalLoadingService);

  readonly user = signal<AuthUser | null>(null);
  readonly status = signal<AuthStatus>('checking');

  readonly isAuthenticated = computed(() => this.status() === 'authenticated');

  async refresh(): Promise<void> {
    this.status.set('checking');

    try {
      const user = await firstValueFrom(this.authService.getCurrentUser());

      this.user.set(user);
      this.status.set(user ? 'authenticated' : 'guest');
    } catch (error) {
      const isUnauthenticated =
        CombinedGraphQLErrors.is(error) &&
        error.errors.some((e) => e.extensions?.['code'] === 'UNAUTHENTICATED');

      this.user.set(null);
      this.status.set(isUnauthenticated ? 'guest' : 'error');
    }
  }

  signIn(input: LoginInput): Promise<void> {
    return this.globalLoading.track(async () => {
      const user = await firstValueFrom(this.authService.login(input));

      await this.apollo.client.clearStore();

      this.user.set(user);
      this.status.set('authenticated');
    });
  }

  register(input: RegisterInput): Promise<void> {
    return this.globalLoading.track(async () => {
      const user = await firstValueFrom(this.authService.register(input));

      await this.apollo.client.clearStore();

      this.user.set(user);
      this.status.set('authenticated');
    });
  }

  logout(): Promise<void> {
    return this.globalLoading.track(async () => {
      const success = await firstValueFrom(this.authService.logout());

      if (!success) {
        throw new Error('Logout failed.');
      }

      this.user.set(null);
      this.status.set('guest');

      await this.apollo.client.clearStore();
    });
  }
}
