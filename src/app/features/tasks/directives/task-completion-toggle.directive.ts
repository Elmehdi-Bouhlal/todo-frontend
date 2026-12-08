import { Directive, computed, input, output } from '@angular/core';
import type { TaskCompletionChange } from '../models/task.model';

@Directive({
  selector: 'button[appTaskCompletionToggle]',
  standalone: true,
  host: {
    '[class.border-cyan-500]': 'completed()',
    '[class.bg-cyan-500]': 'completed()',
    '[attr.aria-label]': 'ariaLabel()',
    '[attr.aria-pressed]': 'completed()',
    '(click)': 'toggle()',
  },
})
export class TaskCompletionToggleDirective {
  readonly taskId = input.required<string>();
  readonly taskTitle = input.required<string>();
  readonly completed = input(false);
  readonly taskCompletionChange = output<TaskCompletionChange>();

  protected readonly ariaLabel = computed(() =>
    this.completed()
      ? `Mark ${this.taskTitle()} incomplete`
      : `Mark ${this.taskTitle()} complete`,
  );

  protected toggle(): void {
    this.taskCompletionChange.emit({
      taskId: this.taskId(),
      completed: !this.completed(),
    });
  }
}
