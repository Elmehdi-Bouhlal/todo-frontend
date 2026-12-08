import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { MAT_SNACK_BAR_DATA, MatSnackBarRef, MatSnackBarModule } from '@angular/material/snack-bar';

import {
  LucideDynamicIcon,
  LucideCircleCheck,
  LucideCircleX,
  LucideTriangleAlert,
  LucideInfo,
} from '@lucide/angular';

import type { NotificationData } from '../notification.model';

const ICONS = {
  success: LucideCircleCheck,
  error: LucideCircleX,
  warning: LucideTriangleAlert,
  info: LucideInfo,
};

@Component({
  selector: 'app-notification-toast',
  imports: [MatSnackBarModule, LucideDynamicIcon],
  templateUrl: './notification-toast.html',
  styleUrl: './notification-toast.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotificationToast {
  protected readonly data = inject<NotificationData>(MAT_SNACK_BAR_DATA);

  protected readonly icon = ICONS[this.data.type];

  private readonly snackBarRef = inject(MatSnackBarRef<NotificationToast>);

  protected dismiss(): void {
    this.snackBarRef.dismiss();
  }
}
