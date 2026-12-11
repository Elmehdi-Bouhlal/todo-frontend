import { ChangeDetectionStrategy, Component, inject, output, signal } from '@angular/core';
import { email, form, FormField, FormRoot, required } from '@angular/forms/signals';
import { LucideEye, LucideLockKeyhole, LucideMail } from '@lucide/angular';
import { NotificationService } from '../../../core/notifications/notification.service';
import { LoadingSpinner } from '../../../shared/ui/loading-spinner/loading-spinner';
import { AuthSessionService } from '../../../core/auth/auth-session.service';

@Component({
  selector: 'app-login-form',
  imports: [FormField, FormRoot, LucideEye, LucideLockKeyhole, LucideMail, LoadingSpinner],
  templateUrl: './login-form.html',
  styleUrls: ['../auth-form.css', './login-form.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginForm {
  private readonly authSession = inject(AuthSessionService);
  private readonly notif = inject(NotificationService);
  readonly loginSucceeded = output<void>();
  readonly verificationRequested = output<void>();
  protected readonly passwordVisible = signal(false);
  readonly registerRequested = output<void>();
  protected readonly loginModel = signal({
    email: '',
    password: '',
  });

  protected readonly loginForm = form(
    this.loginModel,
    (path) => {
      required(path.email, { message: 'Email is required.' });
      email(path.email, { message: 'Enter a valid email address.' });
      required(path.password, { message: 'Password is required.' });
    },
    {
      submission: {
        action: async (form) => {
          try {
            const outcome = await this.authSession.signIn(form().value());
            if (outcome === 'verify_email') {
              this.notif.info('Check your email for a verification code.');
              this.verificationRequested.emit();
              return;
            }
            this.loginSucceeded.emit();
            this.notif.success('Welcome back!');
            return;
          } catch {
            const msg = 'Unable to log in. Check your credentials';
            this.notif.error(msg);
            return {
              kind: 'serverError',
              message: msg,
            };
          }
        },
      },
    },
  );

  protected togglePasswordVisibility(): void {
    this.passwordVisible.update((visible) => !visible);
  }

  protected async loginWithGoogle(): Promise<void> {
    try {
      await this.authSession.loginWithGoogle();
    } catch {
      this.notif.error('Unable to start Google authentication.');
    }
  }

  protected openRegister(): void {
    this.registerRequested.emit();
  }
}
