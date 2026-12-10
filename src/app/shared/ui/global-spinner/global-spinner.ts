import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { GlobalLoadingService } from './global-loading.service';

@Component({
  imports: [MatProgressBarModule],
  selector: 'app-global-spinner',
  styleUrl: './global-spinner.css',
  templateUrl: './global-spinner.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GlobalSpinner {
  protected readonly loading = inject(GlobalLoadingService).loading;
}
