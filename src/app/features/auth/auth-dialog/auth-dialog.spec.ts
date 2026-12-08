import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LoginForm } from '../login-form/login-form';
import { RegisterForm } from '../register-form/register-form';
import { AuthDialog } from './auth-dialog';

@Component({
  imports: [AuthDialog, LoginForm, RegisterForm],
  template: `
    <app-auth-dialog [(open)]="open">
      @if (showLogin()) {
        <app-login-form (registerRequested)="showLogin.set(false)" />
      } @else {
        <app-register-form (loginRequested)="showLogin.set(true)" />
      }
    </app-auth-dialog>
  `,
})
class AuthDialogHost {
  readonly open = signal(false);
  readonly showLogin = signal(false);
}

describe('AuthDialog', () => {
  let fixture: ComponentFixture<AuthDialogHost>;
  let dialog: HTMLDialogElement;

  beforeEach(() => {
    fixture = TestBed.createComponent(AuthDialogHost);
    fixture.detectChanges();
    dialog = fixture.nativeElement.querySelector('dialog');

    // jsdom does not implement the native modal methods.
    dialog.showModal = () => (dialog.open = true);
    dialog.close = () => (dialog.open = false);

    fixture.componentInstance.open.set(true);
    fixture.detectChanges();
  });

  it('projects both auth forms and lets the host switch between them', () => {
    expect(dialog.querySelector('app-register-form input[type="email"]')).toBeTruthy();

    dialog.querySelector<HTMLButtonElement>('app-register-form .form-switch button')!.click();
    fixture.detectChanges();

    const loginForm = dialog.querySelector('app-login-form')!;
    const password = loginForm.querySelector<HTMLInputElement>('input[name="password"]')!;
    expect(password.type).toBe('password');
    loginForm.querySelector<HTMLButtonElement>('.password-toggle')!.click();
    fixture.detectChanges();
    expect(password.type).toBe('text');

    loginForm.querySelector<HTMLButtonElement>('.form-switch button')!.click();
    fixture.detectChanges();

    expect(dialog.querySelector('app-register-form')).toBeTruthy();
    expect(dialog.open).toBe(true);
  });

  it('updates the host when dismissed through the close button or Escape', () => {
    dialog.querySelector<HTMLButtonElement>('.close-button')!.click();
    fixture.detectChanges();

    expect(fixture.componentInstance.open()).toBe(false);
    expect(dialog.open).toBe(false);

    fixture.componentInstance.open.set(true);
    fixture.detectChanges();
    const cancel = new Event('cancel', { cancelable: true });
    dialog.dispatchEvent(cancel);
    fixture.detectChanges();

    expect(cancel.defaultPrevented).toBe(true);
    expect(fixture.componentInstance.open()).toBe(false);
    expect(dialog.open).toBe(false);
  });
});
