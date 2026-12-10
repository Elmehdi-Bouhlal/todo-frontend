import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import {
  LucideCalendarDays,
  LucideCheck,
  LucideChevronRight,
  LucideEllipsisVertical,
  LucideListTodo,
  LucideStar,
  LucideTrash,
} from '@lucide/angular';
import { catchError, map, of, startWith } from 'rxjs';
import { SlideOver } from '../../../shared/ui/slide-over/slide-over';
import { TaskService } from '../data-access/task.service';
import { TaskCompletionToggleDirective } from '../directives/task-completion-toggle.directive';
import type { TaskCompletionChange, TaskDetails, UpcomingTask } from '../models/task.model';
import { TaskForm } from '../task-form/task-form';
import type { UpcomingFilterId, UpcomingPageState } from './upcoming.model';
import { UPCOMING_FILTERS, UPCOMING_INITIAL_STATE } from './upcoming.config';
import { UpcomingFilterPipe } from './upcoming-filter.pipe';
import { DatePicker, type SelectedDateRange } from '../../../shared/ui/date-picker/date-picker';

@Component({
  imports: [
    RouterLink,
    LucideCalendarDays,
    LucideCheck,
    LucideChevronRight,
    LucideEllipsisVertical,
    LucideListTodo,
    LucideStar,
    LucideTrash,
    SlideOver,
    TaskCompletionToggleDirective,
    TaskForm,
    UpcomingFilterPipe,
    DatePicker,
  ],
  selector: 'app-upcoming',
  styleUrl: './upcoming.css',
  templateUrl: './upcoming.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Upcoming {
  private readonly taskService = inject(TaskService);

  protected readonly filters = UPCOMING_FILTERS;
  protected readonly selectedFilter = signal<UpcomingFilterId>('all');
  protected readonly completedTaskIds = signal<ReadonlySet<string>>(new Set());
  protected readonly favoriteTaskIds = signal<ReadonlySet<string>>(new Set());
  protected readonly selectedTask = signal<UpcomingTask | null>(null);
  protected readonly state = toSignal(
    this.taskService.getUpcomingTasks().pipe(
      map((data): UpcomingPageState => ({
        data,
        loading: false,
        error: false,
      })),
      startWith(UPCOMING_INITIAL_STATE),
      catchError(() =>
        of<UpcomingPageState>({
          data: null,
          loading: false,
          error: true,
        }),
      ),
    ),
    { initialValue: UPCOMING_INITIAL_STATE },
  );

  protected selectFilter(filter: UpcomingFilterId, event?: SelectedDateRange): void {
    if (event !== undefined) {
      console.log(event);
    }
    this.selectedFilter.set(filter);
  }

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

  protected openTask(task: UpcomingTask): void {
    this.selectedTask.set(task);

    if (task.favorite) {
      this.favoriteTaskIds.update((currentIds) => new Set(currentIds).add(task.id));
    }
  }

  protected closeTask(): void {
    this.selectedTask.set(null);
  }

  protected toggleFavorite(): void {
    const task = this.selectedTask();
    if (!task) return;

    this.favoriteTaskIds.update((currentIds) => {
      const updatedIds = new Set(currentIds);

      if (updatedIds.has(task.id)) {
        updatedIds.delete(task.id);
      } else {
        updatedIds.add(task.id);
      }

      return updatedIds;
    });
  }

  protected saveTask(task: TaskDetails): void {
    this.selectedTask.update((selectedTask) =>
      selectedTask?.id === task.id ? { ...selectedTask, ...task } : selectedTask,
    );
    this.closeTask();
  }

  protected deleteTask(taskId: string): void {
    if (this.selectedTask()?.id === taskId) {
      this.closeTask();
    }
  }
}
