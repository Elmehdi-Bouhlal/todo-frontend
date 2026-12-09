import { Component, input } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-loading-spinner',
  imports: [MatProgressSpinnerModule],
  templateUrl: './loading-spinner.html',
})
export class LoadingSpinner {
  readonly diameter = input(20);
  readonly label = input('Loading');
  readonly color = input<string>();
}