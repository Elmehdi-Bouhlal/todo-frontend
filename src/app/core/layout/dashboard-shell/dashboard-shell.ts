import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AuthDialogState } from '../../../features/auth/auth-dialog/auth-dialog.state';
import { AuthDialog } from '../../../features/auth/auth-dialog/auth-dialog';
import { LoginForm } from '../../../features/auth/login-form/login-form';
import { RegisterForm } from '../../../features/auth/register-form/register-form';
import { Sidebar } from '../sidebar/sidebar';
import { GlobalSpinner } from '../../../shared/ui/global-spinner/global-spinner';

@Component({
  selector: 'app-dashboard-shell',
  imports: [RouterOutlet, Sidebar, AuthDialog, LoginForm, RegisterForm, GlobalSpinner],
  providers: [AuthDialogState],
  templateUrl: './dashboard-shell.html',
  styleUrl: './dashboard-shell.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardShell {
  protected readonly authDialog = inject(AuthDialogState);
}
