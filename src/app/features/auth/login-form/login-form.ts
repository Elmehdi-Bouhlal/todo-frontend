import { ChangeDetectionStrategy, Component, inject, output, signal } from '@angular/core';
import { email, form, FormField, FormRoot, required } from '@angular/forms/signals';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { LucideEye, LucideLockKeyhole, LucideMail } from '@lucide/angular';
import { NotificationService } from '../../../core/notifications/notification.service';
import { LoadingSpinner } from '../../../shared/ui/loading-spinner/loading-spinner';
import { AuthSessionService } from '../../../core/auth/auth-session.service';

@Component({
  selector: 'app-login-form',
  imports: [
    FormField,
    FormRoot,
    LucideEye,
    LucideLockKeyhole,
    LucideMail,
    MatProgressSpinnerModule,
    LoadingSpinner,
  ],
  templateUrl: './login-form.html',
  styleUrls: ['../auth-form.css', './login-form.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginForm {
  private readonly authSession = inject(AuthSessionService);
  private readonly notif = inject(NotificationService);
  readonly loginSucceeded = output<void>();
  protected readonly passwordVisible = signal(false);
  readonly registerRequested = output<void>();
  protected readonly loginModel = signal({
    email: '',
    password: '',
  });

  protected readonly loginForm = form(
    this.loginModel,
    (path) => {
      required(path.email);
      email(path.email);
      required(path.password);
    },
    {
      submission: {
        action: async (form) => {
          try {
            await this.authSession.signIn(form().value());
            this.loginSucceeded.emit();
            this.notif.success('Welcome back!');
            return;
          } catch {
            this.notif.error('Unable to log in. Check your credentials');
            return {
              kind: 'serverError',
              message: 'Unable to log in. Check your credentials.',
            };
          }
        },
      },
    },
  );

  protected togglePasswordVisibility(): void {
    this.passwordVisible.update((visible) => !visible);
  }

  protected loginWithGoogle(): void {}

  protected openRegister(): void {
    this.registerRequested.emit();
  }
}
