import { Pipe, PipeTransform } from '@angular/core';
import type { TaskGroup, UpcomingTask } from '../models/task.model';
import type { UpcomingFilterId } from './upcoming.model';

@Pipe({
  name: 'upcomingTaskFilter',
  standalone: true,
})
export class UpcomingFilterPipe implements PipeTransform {
  transform(
    groups: readonly TaskGroup<UpcomingTask>[] | null | undefined,
    filter: UpcomingFilterId,
  ): readonly TaskGroup<UpcomingTask>[] {
    if (!groups) return [];

    return groups
      .map((group) => ({
        ...group,
        tasks: group.tasks.filter((task) => {
          if (filter === 'all') return true;
          if (filter === 'next-7-days') return task.dueInDays <= 7;
          if (filter === 'next-30-days') return task.dueInDays <= 30;
          return task.dueInDays > 30;
        }),
      }))
      .filter((group) => group.tasks.length > 0);
  }
}
