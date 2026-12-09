import { Component, inject, model, signal } from '@angular/core';
import { LoadingSpinner } from '../../../shared/ui/loading-spinner/loading-spinner';
import { NotificationService } from '../../../core/notifications/notification.service';
import { AuthSessionService } from '../../../core/auth/auth-session.service';
import { LucideLogOut, LucideX } from '@lucide/angular';
import { AuthDialog } from '../auth-dialog/auth-dialog';

@Component({
  selector: 'app-logout-dialog',
  imports: [AuthDialog, LucideLogOut, LucideX, LoadingSpinner],
  styleUrl: './logout-dialog.css',
  templateUrl: './logout-dialog.html',
})
export class LogoutDialog {
  private readonly authSession = inject(AuthSessionService);
  private readonly notif = inject(NotificationService);

  readonly open = model(false);
  protected readonly loading = signal(false);

  protected async logout(): Promise<void> {
    if (this.loading()) return;

    this.loading.set(true);

    try {
      await this.authSession.logout();

      this.open.set(false);
      this.notif.success('You have been logged out successfully.');
    } catch {
      this.notif.error('Unable to log out. Please try again.');
    } finally {
      this.loading.set(false);
    }
  }
}
