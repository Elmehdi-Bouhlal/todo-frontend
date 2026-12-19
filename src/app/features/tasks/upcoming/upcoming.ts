import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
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
import { firstValueFrom } from 'rxjs';
import { NotificationService } from '../../../core/notifications/notification.service';
import { ListService } from '../../lists/data-access/list.service';
import { GlobalLoadingService } from '../../../shared/ui/global-spinner/global-loading.service';
import { SlideOver } from '../../../shared/ui/slide-over/slide-over';
import { TaskService } from '../data-access/task.service';
import { TaskCompletionToggleDirective } from '../directives/task-completion-toggle.directive';
import type { TaskCompletionChange, TaskDetail } from '../models/task.model';
import { TaskForm } from '../task-form/task-form';
import type { UpcomingFilterId } from './upcoming.model';
import { UPCOMING_FILTERS } from './upcoming.config';
import { UpcomingFilterPipe } from './upcoming-filter.pipe';
import { DatePicker, type SelectedDateRange } from '../../../shared/ui/date-picker/date-picker';

@Component({
  imports: [
    AsyncPipe,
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
  private readonly listService = inject(ListService);
  private readonly taskService = inject(TaskService);
  private readonly globalLoading = inject(GlobalLoadingService);
  private readonly notifications = inject(NotificationService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly filters = UPCOMING_FILTERS;
  protected readonly selectedFilter = signal<UpcomingFilterId>('all');
  protected readonly completedTasks = signal<ReadonlyMap<string, boolean>>(new Map());
  protected readonly favoriteTasks = signal<ReadonlyMap<string, boolean>>(new Map());
  protected readonly selectedTask = signal<TaskDetail | null>(null);
  protected readonly state = this.globalLoading.trackObservable(() =>
    this.listService.getListsWithTasks(),
  );

  protected selectFilter(filter: UpcomingFilterId, event?: SelectedDateRange): void {
    if (event !== undefined) {
      console.log(event);
    }
    this.selectedFilter.set(filter);
  }

  protected updateTaskCompletion(change: TaskCompletionChange): void {
    this.completedTasks.update((tasks) => new Map(tasks).set(change.taskId, change.completed));
  }

  protected async openTask(taskId: string | number): Promise<void> {
    try {
      this.selectedTask.set(
        await this.globalLoading.track(() =>
          firstValueFrom(
            this.taskService
              .getTaskDetails(Number(taskId))
              .pipe(takeUntilDestroyed(this.destroyRef)),
          ),
        ),
      );
    } catch {
      this.notifications.error('Unable to load task details.');
    }
  }

  protected closeTask(): void {
    this.selectedTask.set(null);
  }

  protected toggleFavorite(task: TaskDetail): void {
    this.favoriteTasks.update((tasks) =>
      new Map(tasks).set(task.id, !(tasks.get(task.id) ?? task.favorite)),
    );
  }
}
