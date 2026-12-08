import { ChangeDetectionStrategy, Component, inject, output, signal } from '@angular/core';
import { email, form, FormField, FormRoot, required } from '@angular/forms/signals';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { LucideEye, LucideLockKeyhole, LucideMail } from '@lucide/angular';
import { AuthService } from '../data-access/auth.service';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-login-form',
  imports: [
    FormField,
    FormRoot,
    LucideEye,
    LucideLockKeyhole,
    LucideMail,
    MatProgressSpinnerModule,
  ],
  templateUrl: './login-form.html',
  styleUrl: '../auth-form.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginForm {
  private readonly authService = inject(AuthService);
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
            await firstValueFrom(this.authService.login(form().value()));
            return;
          } catch {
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
