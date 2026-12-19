import { CdkTextareaAutosize } from '@angular/cdk/text-field';
import {
  ChangeDetectionStrategy,
  Component,
  effect,
  input,
  output,
  signal,
} from '@angular/core';
import { form, FormField, FormRoot, maxLength, pattern, required } from '@angular/forms/signals';
import type { ErrorStateMatcher } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import {
  LucideCheck,
  LucidePlus,
} from '@lucide/angular';
import { DatePicker } from '../../../shared/ui/date-picker/date-picker';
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
    LucideCheck,
    LucidePlus,
    TaskCompletionToggleDirective,
  ],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TaskForm {
  readonly task = input.required<TaskDetail>();
  readonly listOptions = input<readonly List[]>([]);
  readonly saved = output<TaskUpdateRequest>();
  readonly deleted = output<string>();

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

    this.saved.emit({ taskId: task.id, changes });
  }

  protected deleteTask(): void {
    this.deleted.emit(this.task().id);
  }
}
