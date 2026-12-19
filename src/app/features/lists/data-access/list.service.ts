import { DestroyRef, inject, Service, signal } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { defer, map, tap, type Observable } from 'rxjs';
import type {
  GetListOptionsResult,
  GetListsWithTasksResult,
  List,
  ListTask,
  ListWithTasks,
  TaskDueDateRange,
} from '../models/list.model';
import { GET_LIST_OPTIONS_QUERY, GET_LISTS_WITH_TASKS_QUERY } from './list.queries';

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

  getListOptions(): Observable<readonly List[]> {
    return this.apollo.query<GetListOptionsResult>({ query: GET_LIST_OPTIONS_QUERY }).pipe(
      map(({ data }) => {
        if (!data?.lists) throw new Error('List options response is missing.');
        return data.lists;
      }),
    );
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

  removeTask(taskId: string | number): void {
    const id = String(taskId);
    this.listsState.update((lists) =>
      lists.map((list) => ({
        ...list,
        tasks: list.tasks.filter((task) => String(task.id) !== id),
      })),
    );
  }

  moveTask(
    taskId: string | number,
    destination: List | null,
    changes: Partial<Omit<ListTask, 'id'>>,
  ): void {
    const destinationId = destination ? String(destination.id) : null;
    this.listsState.update((lists) => {
      const matchesTask = (task: ListTask) => String(task.id) === String(taskId);
      const source = lists.find((list) => list.tasks.some(matchesTask));
      const task = source?.tasks.find(matchesTask);
      if (!source || !task) return lists;

      const movedTask = { ...task, ...changes };
      const updatedLists = lists.map((list) => {
        const tasks = list === source ? list.tasks.filter((entry) => !matchesTask(entry)) : list.tasks;
        if (String(list.id) === destinationId) return { ...list, tasks: [...tasks, movedTask] };
        return list === source ? { ...list, tasks } : list;
      });

      if (destination && !lists.some((list) => String(list.id) === destinationId)) {
        updatedLists.push({ ...destination, tasks: [movedTask] });
      }

      return updatedLists;
    });
  }
}
