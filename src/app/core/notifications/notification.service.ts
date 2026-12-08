import { inject, Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import type { NotificationType } from './notification.model';
import { NotificationToast } from './notification-toast/notification-toast';

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private readonly snackBar = inject(MatSnackBar);

  private show(message: string, type: NotificationType): void {
    this.snackBar.openFromComponent(NotificationToast, {
      data: { message, type },
      horizontalPosition: 'end',
      verticalPosition: 'bottom',
      panelClass: [
        'taskflow-toast',
        `snackbar-${type}`,
      ],
      announcementMessage: message,
      politeness: type === 'error' ? 'assertive' : 'polite',
      duration: 5000
    });
  }

  success(message: string): void {
    this.show(message, 'success');
  }

  error(message: string): void {
    this.show(message, 'error');
  }

  info(message: string): void {
    this.show(message, 'info');
  }

  warning(message: string): void {
    this.show(message, 'warning');
  }
}
