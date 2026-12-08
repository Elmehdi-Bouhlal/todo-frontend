import { ChangeDetectionStrategy, Component, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LucideEye, LucideLockKeyhole, LucideMail, LucideUserRound } from '@lucide/angular';

@Component({
  selector: 'app-register-form',
  imports: [FormsModule, LucideEye, LucideLockKeyhole, LucideMail, LucideUserRound],
  templateUrl: './register-form.html',
  styleUrl: '../auth-form.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RegisterForm {
  readonly loginRequested = output<void>();

  protected readonly passwordVisible = signal(false);

  protected register(): void {}

  protected togglePasswordVisibility(): void {
    this.passwordVisible.update((visible) => !visible);
  }

  protected registerWithGoogle(): void {}

  protected openLogin(): void {
    this.loginRequested.emit();
  }
}
