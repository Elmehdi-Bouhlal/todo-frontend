import { CdkTextareaAutosize } from '@angular/cdk/text-field';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  effect,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { form, FormField, FormRoot, maxLength, pattern, required } from '@angular/forms/signals';
import type { ErrorStateMatcher } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import {
  LucideCheck,
  LucidePlus,
  LucideSave,
  LucideTrash,
} from '@lucide/angular';
import { firstValueFrom } from 'rxjs';
import { NotificationService } from '../../../core/notifications/notification.service';
import { Confirm } from '../../../shared/ui/confirm/confirm';
import { DatePicker } from '../../../shared/ui/date-picker/date-picker';
import { GlobalLoadingService } from '../../../shared/ui/global-spinner/global-loading.service';
import { ListService } from '../../lists/data-access/list.service';
import type { List } from '../../lists/models/list.model';
import { TaskCompletionToggleDirective } from '../directives/task-completion-toggle.directive';
import type {
  TaskCompletionChange,
  TaskDetail,
  TaskUpdateRequest,
  UpdateTaskInput,
} from '../models/task.model';

@Component({
  selector: 'app-task-form',
  imports: [
    CdkTextareaAutosize,
    FormField,
    FormRoot,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    DatePicker,
    Confirm,
    LucideCheck,
    LucidePlus,
    LucideSave,
    LucideTrash,
    TaskCompletionToggleDirective,
  ],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TaskForm {
  private readonly listService = inject(ListService);
  private readonly globalLoading = inject(GlobalLoadingService);
  private readonly notifications = inject(NotificationService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly listOptions = signal<readonly List[] | null>(null);
  private readonly deleteConfirmation = viewChild.required(Confirm);

  readonly task = input.required<TaskDetail>();
  readonly saved = output<TaskUpdateRequest>();
  readonly deleted = output<string>();

  protected readonly loadingLists = signal(false);
  protected readonly availableLists = computed(() => {
    const current = this.task().list;
    const options = this.listOptions() ?? [];
    return current && !options.some((list) => String(list.id) === String(current.id))
      ? [current, ...options]
      : options;
  });

  protected readonly completedSubtaskIds = signal<ReadonlySet<string>>(
    new Set(),
  );
  private readonly taskModel = signal({
    title: '',
    description: '',
    dueDate: '',
    listId: '',
  });
  protected readonly taskForm = form(
    this.taskModel,
    (path) => {
      required(path.title, { message: 'Enter a task title.' });
      pattern(path.title, /\S/, { message: 'Enter a task title.' });
      maxLength(path.title, 200, { message: 'Use 200 characters or fewer.' });
      required(path.dueDate, { message: 'Choose a due date.' });
      pattern(path.listId, /^\d+$/, { message: 'Choose a valid list.' });
    },
    { submission: { action: async () => this.saveTask() } },
  );
  protected readonly listErrorMatcher: ErrorStateMatcher = {
    isErrorState: () => this.taskForm.listId().touched() && this.taskForm.listId().invalid(),
  };

  constructor() {
    effect(() => {
      const task = this.task();

      this.taskForm().reset({
        title: task.title,
        description: task.description,
        dueDate: task.dueDate?.slice(0, 10) ?? '',
        listId: String(task.list?.id ?? ''),
      });
      this.completedSubtaskIds.set(
        new Set(
          task.subtasks
            .filter((subtask) => subtask.isCompleted)
            .map((subtask) => subtask.id),
        ),
      );
    });
  }

  protected async loadListOptions(opened: boolean): Promise<void> {
    if (!opened || this.loadingLists() || this.listOptions() !== null) return;

    this.loadingLists.set(true);
    try {
      const lists = await this.globalLoading.track(() =>
        firstValueFrom(this.listService.getListOptions().pipe(takeUntilDestroyed(this.destroyRef))),
      );
      this.listOptions.set(lists);
    } catch {
      if (!this.destroyRef.destroyed) this.notifications.error('Unable to load lists.');
    } finally {
      this.loadingLists.set(false);
    }
  }

  protected updateSubtaskCompletion(change: TaskCompletionChange): void {
    this.completedSubtaskIds.update((currentIds) => {
      const updatedIds = new Set(currentIds);

      if (change.completed) {
        updatedIds.add(change.taskId);
      } else {
        updatedIds.delete(change.taskId);
      }

      return updatedIds;
    });
  }

  private saveTask(): void {
    const { title, description, dueDate, listId } = this.taskForm().value();
    const task = this.task();
    const changes: UpdateTaskInput = {};

    if (title !== task.title) changes.title = title;
    if (description !== task.description) changes.description = description;
    if (dueDate !== (task.dueDate?.slice(0, 10) ?? '')) {
      changes.dueDate = `${dueDate}T00:00:00Z`;
    }
    if (listId !== String(task.list?.id ?? '')) changes.listId = listId ? Number(listId) : null;

    const destination = this.availableLists().find((list) => Number(list.id) === changes.listId);
    this.saved.emit({ taskId: task.id, changes, ...(destination && { destination }) });
  }

  protected deleteTask(): void {
    this.deleteConfirmation().open();
  }

  protected confirmDelete(): void {
    this.deleted.emit(this.task().id);
  }
}
