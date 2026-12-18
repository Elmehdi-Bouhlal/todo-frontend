import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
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
import { ListService } from '../../lists/data-access/list.service';
import type { List, ListTask } from '../../lists/models/list.model';
import { GlobalLoadingService } from '../../../shared/ui/global-spinner/global-loading.service';
import { SlideOver } from '../../../shared/ui/slide-over/slide-over';
import { TaskCompletionToggleDirective } from '../directives/task-completion-toggle.directive';
import type { TaskCompletionChange, TaskDetails } from '../models/task.model';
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
  private readonly globalLoading = inject(GlobalLoadingService);

  protected readonly filters = UPCOMING_FILTERS;
  protected readonly selectedFilter = signal<UpcomingFilterId>('all');
  protected readonly completedTasks = signal<ReadonlyMap<string, boolean>>(new Map());
  protected readonly favoriteTasks = signal<ReadonlyMap<string, boolean>>(new Map());
  protected readonly selectedTask = signal<TaskDetails | null>(null);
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

  protected openTask(task: ListTask, list: List): void {
    this.selectedTask.set({
      id: String(task.id),
      title: task.title,
      completed: this.completedTasks().get(String(task.id)) ?? task.isCompleted,
      favorite: this.favoriteTasks().get(String(task.id)) ?? task.favorite,
      dueDate: task.dueDate?.slice(0, 10) ?? '',
      list: { id: String(list.id), label: list.label, color: list.color ?? '#94a3b8' },
      tags: (task.tags ?? []).map((tag) => ({ id: String(tag.id), label: tag.label })),
      description: '',
      subtasks: [],
    });
  }

  protected closeTask(): void {
    this.selectedTask.set(null);
  }

  protected toggleFavorite(): void {
    const task = this.selectedTask();
    if (!task) return;

    this.favoriteTasks.update((tasks) =>
      new Map(tasks).set(task.id, !(tasks.get(task.id) ?? task.favorite)),
    );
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
