import { Pipe, PipeTransform } from '@angular/core';
import type { ListWithTasks } from '../../lists/models/list.model';
import type { UpcomingFilterId } from './upcoming.model';

@Pipe({
  name: 'upcomingTaskFilter',
  standalone: true,
})
export class UpcomingFilterPipe implements PipeTransform {
  transform(
    lists: readonly ListWithTasks[],
    filter: UpcomingFilterId,
  ): readonly ListWithTasks[] {
    const today = new Date();
    const todayUtc = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());

    return lists
      .map((list) => ({
        ...list,
        tasks: list.tasks.filter((task) => {
          if (filter === 'all') return true;
          if (!task.dueDate) return false;
          const dueInDays = (Date.parse(task.dueDate.slice(0, 10)) - todayUtc) / 86_400_000;
          if (filter === 'next-7-days') return dueInDays <= 7;
          if (filter === 'next-30-days') return dueInDays <= 30;
          return dueInDays > 30;
        }),
      }))
      .filter((list) => list.tasks.length > 0);
  }
}
