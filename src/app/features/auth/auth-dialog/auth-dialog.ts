import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  effect,
  inject,
  input,
  model,
  viewChild,
} from '@angular/core';
import { LucideX } from '@lucide/angular';

@Component({
  selector: 'app-auth-dialog',
  imports: [LucideX],
  templateUrl: './auth-dialog.html',
  styleUrl: './auth-dialog.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuthDialog {
  readonly open = model(false);
  readonly ariaLabel = input('Account');

  private readonly dialog = viewChild<ElementRef<HTMLDialogElement>>('dialog');

  constructor() {
    effect(() => {
      const dialog = this.dialog()?.nativeElement;
      const open = this.open();

      if (!dialog || dialog.open === open) return;

      if (open) {
        dialog.showModal();
      } else {
        dialog.close();
      }
    });
  }

  protected async closeDialog(event?: Event): Promise<void>  {
    event?.preventDefault();
    this.open.set(false);
  }
}
