import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  inject,
  signal,
  OnInit,
} from '@angular/core';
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
import type { TaskDueDateRange } from '../../lists/models/list.model';
import { GlobalLoadingService } from '../../../shared/ui/global-spinner/global-loading.service';
import { SlideOver } from '../../../shared/ui/slide-over/slide-over';
import { TaskService } from '../data-access/task.service';
import { TaskCompletionToggleDirective } from '../directives/task-completion-toggle.directive';
import type { TaskCompletionChange, TaskDetail } from '../models/task.model';
import { TaskForm } from '../task-form/task-form';
import type { UpcomingFilterId } from './upcoming.model';
import { getUpcomingPeriod, UPCOMING_FILTERS } from './upcoming.config';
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
    DatePicker,
  ],
  selector: 'app-upcoming',
  styleUrl: './upcoming.css',
  templateUrl: './upcoming.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Upcoming implements OnInit {
  private readonly listService = inject(ListService);
  private readonly taskService = inject(TaskService);
  private readonly globalLoading = inject(GlobalLoadingService);
  private readonly notifications = inject(NotificationService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly filters = UPCOMING_FILTERS;
  protected readonly selectedFilter = signal<UpcomingFilterId>('all');
  protected readonly selectedTask = signal<TaskDetail | null>(null);
  protected readonly state = this.listService.lists;
  protected readonly listsWithTasks = computed(() =>
    this.state().filter((list) => list.tasks.length > 0),
  );
  protected readonly loading = this.globalLoading.loading;
  protected readonly loadError = signal(false);
  protected readonly selectedTaskFavorite = computed(() => {
    const selected = this.selectedTask();
    if (!selected) return false;

    const task = this.state()
      .flatMap((list) => list.tasks)
      .find((task) => String(task.id) === String(selected.id));
    return task?.favorite ?? selected.favorite;
  });

  async ngOnInit(): Promise<void> {
    await firstValueFrom(
      this.globalLoading.trackObservable(() => this.listService.getListsWithTasks()),
    );
  }

  protected async selectFilter(filter: UpcomingFilterId, range?: SelectedDateRange): Promise<void> {
    if (filter === 'custom' && !range) return;
    this.selectedFilter.set(filter);
    await firstValueFrom(
      this.globalLoading.trackObservable(() =>
        this.listService.getListsWithTasks(getUpcomingPeriod(filter, range)),
      ),
    );
  }

  protected updateTaskCompletion(change: TaskCompletionChange): void {
    this.listService.updateTask(change.taskId, { isCompleted: change.completed });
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
    this.listService.updateTask(task.id, { favorite: !this.selectedTaskFavorite() });
  }
}
