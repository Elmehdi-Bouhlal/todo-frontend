import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterOutlet } from '@angular/router';
import { AuthDialogState } from '../../../features/auth/auth-dialog/auth-dialog.state';
import { AuthDialog } from '../../../features/auth/auth-dialog/auth-dialog';
import { LoginForm } from '../../../features/auth/login-form/login-form';
import { RegisterForm } from '../../../features/auth/register-form/register-form';
import { VerifyEmailForm } from '../../../features/auth/verify-email-form/verify-email-form';
import { AuthSessionService } from '../../auth/auth-session.service';
import { NotificationService } from '../../notifications/notification.service';
import { Sidebar } from '../sidebar/sidebar';
import { GlobalSpinner } from '../../../shared/ui/global-spinner/global-spinner';

@Component({
  selector: 'app-dashboard-shell',
  imports: [RouterOutlet, Sidebar, AuthDialog, LoginForm, RegisterForm, VerifyEmailForm, GlobalSpinner],
  providers: [AuthDialogState],
  templateUrl: './dashboard-shell.html',
  styleUrl: './dashboard-shell.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardShell {
  protected readonly authDialog = inject(AuthDialogState);
  private readonly session = inject(AuthSessionService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly notif = inject(NotificationService);

  constructor() {
    effect(() => {
      if (this.session.pendingVerification()) this.authDialog.show('verify-email');
    });

    const params = this.route.snapshot.queryParamMap;
    const googleReturn = params.get('auth') === 'google';
    if (googleReturn || params.has('error')) {
      if (params.has('error') || (!this.session.isAuthenticated() && !this.session.pendingVerification())) {
        this.notif.error('Google sign-in was not completed. Try signing in to your existing account or use another Google account.');
        this.authDialog.show('login');
      } else if (this.session.isAuthenticated()) {
        this.notif.success('Signed in with Google.');
      }
      void this.router.navigate([], {
        relativeTo: this.route, queryParams: { auth: null, error: null },
        queryParamsHandling: 'merge', replaceUrl: true,
      });
    } else if (params.get('auth') === 'register') {
      this.authDialog.show('register');
    } else if (params.get('auth') === 'login') {
      this.authDialog.show('login');
    }
  }
}
