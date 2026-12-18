import { inject, Service } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { map, type Observable } from 'rxjs';
import type { GetListsWithTasksResult, ListWithTasks } from '../models/list.model';
import { GET_LISTS_WITH_TASKS_QUERY } from './list.queries';

@Service()
export class ListService {
  private readonly apollo = inject(Apollo);

  getListsWithTasks(): Observable<readonly ListWithTasks[]> {
    return this.apollo
      .query<GetListsWithTasksResult>({ query: GET_LISTS_WITH_TASKS_QUERY })
      .pipe(
        map(({ data }) => {
          if (!data?.lists) {
            throw new Error('Lists response is missing.');
          }

          return data.lists;
        }),
      );
  }
}
