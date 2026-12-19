import {
  ChangeDetectionStrategy,
  Component,
  effect,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import {
  LucideCheck,
  LucideChevronDown,
  LucidePlus,
} from '@lucide/angular';
import { TaskCompletionToggleDirective } from '../directives/task-completion-toggle.directive';
import type {
  TaskCompletionChange,
  TaskDetail,
} from '../models/task.model';

@Component({
  selector: 'app-task-form',
  imports: [
    ReactiveFormsModule,
    LucideCheck,
    LucideChevronDown,
    LucidePlus,
    TaskCompletionToggleDirective,
  ],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TaskForm {
  private readonly formBuilder = inject(FormBuilder);

  readonly task = input.required<TaskDetail>();
  readonly saved = output<TaskDetail>();
  readonly deleted = output<string>();

  protected readonly completedSubtaskIds = signal<ReadonlySet<string>>(
    new Set(),
  );
  protected readonly form = this.formBuilder.nonNullable.group({
    title: ['', Validators.required],
    description: [''],
    dueDate: ['', Validators.required],
  });

  constructor() {
    effect(() => {
      const task = this.task();

      this.form.reset({
        title: task.title,
        description: task.description,
        dueDate: task.dueDate?.slice(0, 10) ?? '',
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

  protected saveTask(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const formValue = this.form.getRawValue();
    const task = this.task();

    this.saved.emit({
      ...task,
      ...formValue,
      subtasks: task.subtasks.map((subtask) => ({
        ...subtask,
        isCompleted: this.completedSubtaskIds().has(subtask.id),
      })),
    });
  }

  protected deleteTask(): void {
    this.deleted.emit(this.task().id);
  }
}
