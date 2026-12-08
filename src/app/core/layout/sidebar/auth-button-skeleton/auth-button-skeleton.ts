import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-auth-button-skeleton',
  templateUrl: './auth-button-skeleton.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'block w-full',
    role: 'status',
    'aria-label': 'Loading account action',
  },
})
export class AuthButtonSkeleton {
  readonly collapsed = input(false);
}
