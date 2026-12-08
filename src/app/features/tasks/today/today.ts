import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import {
  LucideCalendarDays,
  LucideCheck,
  LucideChevronRight,
  LucidePlus,
} from '@lucide/angular';
import { catchError, map, of, startWith } from 'rxjs';
import { TaskService } from '../data-access/task.service';
import { TaskCompletionToggleDirective } from '../directives/task-completion-toggle.directive';
import type { TaskCompletionChange } from '../models/task.model';
import { TODAY_INITIAL_STATE } from './today.config';
import type { TodayPageState } from './today.model';

@Component({
  imports: [
    LucideCalendarDays,
    LucideCheck,
    LucideChevronRight,
    LucidePlus,
    TaskCompletionToggleDirective,
  ],
  selector: 'app-today',
  styleUrl: './today.css',
  templateUrl: './today.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Today {
  private readonly taskService = inject(TaskService);

  protected readonly completedTaskIds = signal<ReadonlySet<string>>(new Set());
  protected readonly state = toSignal(
    this.taskService.getTodayTasks().pipe(
      map(
        (data): TodayPageState => ({
          data,
          loading: false,
          error: false,
        }),
      ),
      startWith(TODAY_INITIAL_STATE),
      catchError(() =>
        of<TodayPageState>({
          data: null,
          loading: false,
          error: true,
        }),
      ),
    ),
    { initialValue: TODAY_INITIAL_STATE },
  );

  protected updateTaskCompletion(change: TaskCompletionChange): void {
    this.completedTaskIds.update((currentIds) => {
      const updatedIds = new Set(currentIds);

      if (change.completed) {
        updatedIds.add(change.taskId);
      } else {
        updatedIds.delete(change.taskId);
      }

      return updatedIds;
    });
  }
}
