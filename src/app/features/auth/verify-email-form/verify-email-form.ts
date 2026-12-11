import { ChangeDetectionStrategy, Component, inject, output, signal } from '@angular/core';
import { AuthSessionService } from '../../../core/auth/auth-session.service';
import { NotificationService } from '../../../core/notifications/notification.service';

@Component({
  selector: 'app-verify-email-form',
  templateUrl: './verify-email-form.html',
  styleUrl: '../auth-form.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VerifyEmailForm {
  private readonly session = inject(AuthSessionService);
  private readonly notif = inject(NotificationService);
  readonly verificationSucceeded = output<void>();
  readonly loginRequested = output<void>();
  protected readonly code = signal('');
  protected readonly loading = signal(false);
  protected readonly error = signal('');

  protected async verify(event: Event): Promise<void> {
    event.preventDefault();
    if (this.loading() || !this.code().trim()) return;
    this.loading.set(true);
    this.error.set('');
    try {
      const outcome = await this.session.verifyEmail(this.code());
      if (outcome === 'authenticated') {
        this.notif.success('Email verified. Welcome!');
        this.verificationSucceeded.emit();
      } else if (outcome === 'guest') {
        this.notif.info('Please log in to continue.');
        this.loginRequested.emit();
      } else {
        this.error.set('Verification is still pending. Check your code.');
      }
    } catch {
      this.error.set('Unable to verify the code. It may be invalid or expired.');
    } finally {
      this.loading.set(false);
    }
  }
}
