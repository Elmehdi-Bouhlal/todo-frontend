import { Injectable, signal } from '@angular/core';

@Injectable()
export class AuthDialogState {
  readonly open = signal(false);

  private readonly activeForm = signal<'login' | 'register'>('login');
  readonly form = this.activeForm.asReadonly();

  show(form: 'login' | 'register' = 'login'): void {
    this.activeForm.set(form);
    this.open.set(true);
  }
}
