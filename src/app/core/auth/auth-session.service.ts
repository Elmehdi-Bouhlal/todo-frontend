import { computed, inject, Injectable, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { Apollo } from 'apollo-angular';

import { AuthService } from '../../features/auth/data-access/auth.service';
import type { AuthUser } from '../../features/auth/models/user.model';
import type { AuthOutcome, AuthResult } from '../../features/auth/models/allauth.model';
import type { AuthStatus } from './auth-session.model';
import type { LoginInput, RegisterInput } from '../../features/auth/models/register.model';
import { GlobalLoadingService } from '../../shared/ui/global-spinner/global-loading.service';

@Injectable({ providedIn: 'root' })
export class AuthSessionService {
  private readonly authService = inject(AuthService);
  private readonly apollo = inject(Apollo);
  private readonly globalLoading = inject(GlobalLoadingService);

  readonly user = signal<AuthUser | null>(null);
  readonly status = signal<AuthStatus>('checking');
  readonly pendingVerification = signal(false);

  readonly isAuthenticated = computed(() => this.status() === 'authenticated');

  private async applyOutcome(result: AuthResult): Promise<AuthOutcome> {
    const { outcome, user } = result;

    this.user.set(null);
    this.status.set('checking');

    await this.apollo.client.clearStore();

    this.pendingVerification.set(outcome === 'verify_email');
    this.user.set(user);

    this.status.set(outcome === 'authenticated' ? 'authenticated' : 'guest');

    return outcome;
  }

  async refresh(): Promise<void> {
    this.status.set('checking');

    try {
      const result = await firstValueFrom(this.authService.getSession());

      await this.applyOutcome(result);
    } catch {
      this.user.set(null);
      this.pendingVerification.set(false);
      this.status.set('error');
    }
  }

  signIn(input: LoginInput): Promise<AuthOutcome> {
    return this.globalLoading.track(async () => {
      const result = await firstValueFrom(this.authService.login(input));

      const outcome = await this.applyOutcome(result);

      if (outcome === 'guest') {
        throw new Error('Login was not completed.');
      }

      return outcome;
    });
  }

  register(input: RegisterInput): Promise<AuthOutcome> {
    return this.globalLoading.track(async () => {
      const result = await firstValueFrom(this.authService.register(input));

      const outcome = await this.applyOutcome(result);

      if (outcome === 'guest') {
        throw new Error('Registration was not completed.');
      }

      return outcome;
    });
  }

  verifyEmail(code: string): Promise<AuthOutcome> {
    return this.globalLoading.track(async () => {
      const result = await firstValueFrom(this.authService.verifyEmail(code));

      return this.applyOutcome(result);
    });
  }

  loginWithGoogle(): Promise<void> {
    return this.authService.loginWithGoogle();
  }

  logout(): Promise<void> {
    return this.globalLoading.track(async () => {
      const success = await firstValueFrom(this.authService.logout());

      if (!success) {
        throw new Error('Logout failed.');
      }

      await this.applyOutcome({
        outcome: 'guest',
        user: null,
      });
    });
  }
}
