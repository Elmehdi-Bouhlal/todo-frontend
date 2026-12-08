import { Component, inject } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { AuthDialogState } from '../../../features/auth/auth-dialog/auth-dialog.state';
import { DashboardShell } from './dashboard-shell';

@Component({ template: '' })
class DashboardChild {
  readonly authDialog = inject(AuthDialogState);
}

describe('DashboardShell', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          {
            path: 'dashboard',
            component: DashboardShell,
            children: [{ path: '', component: DashboardChild }],
          },
        ]),
      ],
    });
  });

  it('should create', async () => {
    const harness = await RouterTestingHarness.create();
    const shell = await harness.navigateByUrl('/dashboard', DashboardShell);

    expect(shell).toBeTruthy();
  });

  it('shares the auth dialog with routed dashboard pages', async () => {
    const harness = await RouterTestingHarness.create('/dashboard');
    const child: DashboardChild = harness.routeDebugElement!.query(
      By.directive(DashboardChild),
    ).componentInstance;
    const dialog = harness.routeNativeElement!.querySelector('dialog')!;

    // jsdom does not implement the native modal methods.
    dialog.showModal = () => (dialog.open = true);
    dialog.close = () => (dialog.open = false);
    expect(dialog.open).toBe(false);

    child.authDialog.show('register');
    harness.detectChanges();
    expect(dialog.open).toBe(true);
    expect(dialog.querySelector('app-register-form')).toBeTruthy();

    dialog.querySelector<HTMLButtonElement>('app-register-form .form-switch button')!.click();
    harness.detectChanges();
    expect(dialog.querySelector('app-login-form')).toBeTruthy();

    dialog.querySelector<HTMLButtonElement>('.close-button')!.click();
    harness.detectChanges();
    expect(child.authDialog.open()).toBe(false);
    expect(dialog.open).toBe(false);
  });
});
