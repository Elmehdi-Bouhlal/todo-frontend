import { Injectable, signal } from '@angular/core';

export type AuthDialogForm = 'login' | 'register' | 'verify-email';

@Injectable()
export class AuthDialogState {
  readonly open = signal(false);
  private readonly activeForm = signal<AuthDialogForm>('login');
  readonly form = this.activeForm.asReadonly();

  show(form: AuthDialogForm = 'login'): void {
    this.activeForm.set(form);
    this.open.set(true);
  }
}
