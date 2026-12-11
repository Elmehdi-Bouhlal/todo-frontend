import { ChangeDetectionStrategy, Component, inject, output, signal } from '@angular/core';

import { email, form, FormField, FormRoot, required } from '@angular/forms/signals';

import { LucideEye, LucideLockKeyhole, LucideMail, LucideUserRound } from '@lucide/angular';

import { AuthSessionService } from '../../../core/auth/auth-session.service';
import { NotificationService } from '../../../core/notifications/notification.service';
import { LoadingSpinner } from '../../../shared/ui/loading-spinner/loading-spinner';

@Component({
  selector: 'app-register-form',
  imports: [
    FormField,
    FormRoot,
    LucideEye,
    LucideLockKeyhole,
    LucideMail,
    LucideUserRound,
    LoadingSpinner,
  ],
  templateUrl: './register-form.html',
  styleUrl: '../auth-form.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RegisterForm {
  readonly loginRequested = output<void>();

  private readonly authSession = inject(AuthSessionService);
  private readonly notif = inject(NotificationService);
  readonly registerSucceeded = output<void>();
  readonly verificationRequested = output<void>();

  protected readonly passwordVisible = signal(false);

  protected readonly registerModel = signal({
    email: '',
    password: '',
    username: '',
  });

  protected readonly registerForm = form(
    this.registerModel,
    (path) => {
      required(path.username, {
        message: 'Username is required.',
      });

      required(path.email, {
        message: 'Email is required.',
      });

      email(path.email, {
        message: 'Enter a valid email address.',
      });

      required(path.password, {
        message: 'Password is required.',
      });
    },
    {
      submission: {
        action: async (field) => {
          try {
            const outcome = await this.authSession.register(field().value());
            if (outcome === 'verify_email') {
              this.notif.info('Check your email for a verification code.');
              this.verificationRequested.emit();
              return;
            }
            this.registerSucceeded.emit();
            this.notif.success('Account created successfully!');
            return;
          } catch {
            const message = 'Unable to create your account.';

            this.notif.error(message);

            return {
              kind: 'serverError',
              message,
            };
          }
        },
      },
    },
  );

  protected togglePasswordVisibility(): void {
    this.passwordVisible.update((visible) => !visible);
  }

  protected async registerWithGoogle(): Promise<void> {
    try {
      await this.authSession.loginWithGoogle();
    } catch {
      this.notif.error('Unable to start Google authentication.');
    }
  }

  protected openLogin(): void {
    this.loginRequested.emit();
  }
}
