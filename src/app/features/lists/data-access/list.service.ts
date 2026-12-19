import { DestroyRef, inject, Service, signal } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { defer, map, tap, type Observable } from 'rxjs';
import type {
  GetListsWithTasksResult,
  ListTask,
  ListWithTasks,
  TaskDueDateRange,
} from '../models/list.model';
import { GET_LISTS_WITH_TASKS_QUERY } from './list.queries';

@Service()
export class ListService {
  private readonly apollo = inject(Apollo);
  private readonly listsState = signal<readonly ListWithTasks[]>([]);
  private requestId = 0;

  readonly lists = this.listsState.asReadonly();

  constructor() {
    const unregister = this.apollo.client.onClearStore(async () => {
      this.requestId++;
      this.listsState.set([]);
    });
    inject(DestroyRef).onDestroy(unregister);
  }

  getListsWithTasks(period?: TaskDueDateRange): Observable<readonly ListWithTasks[]> {
    return defer(() => {
      const requestId = ++this.requestId;
      return this.apollo
        .query<GetListsWithTasksResult, { period?: TaskDueDateRange }>({
          query: GET_LISTS_WITH_TASKS_QUERY,
          variables: period ? { period } : {},
        })
        .pipe(
          map(({ data }) => {
            if (!data?.lists) {
              throw new Error('Lists response is missing.');
            }

            return data.lists;
          }),
          tap((lists) => {
            if (requestId === this.requestId) this.listsState.set(lists);
          }),
        );
    });
  }

  updateTask(taskId: string | number, changes: Partial<Omit<ListTask, 'id'>>): void {
    const id = String(taskId);
    this.listsState.update((lists) =>
      lists.map((list) => ({
        ...list,
        tasks: list.tasks.map((task) => (String(task.id) === id ? { ...task, ...changes } : task)),
      })),
    );
  }
}
