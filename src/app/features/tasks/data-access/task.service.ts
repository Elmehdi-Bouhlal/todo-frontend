import { HttpClient } from '@angular/common/http';
import { Injectable, Injector, inject } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { map, type Observable } from 'rxjs';
import type {
  CalendarEventsResponse,
  DeleteTaskResult,
  GetTaskDetailsResult,
  TaskDetail,
  TaskListResponse,
  UpdatedTask,
  UpdateTaskInput,
  UpdateTaskResult,
} from '../models/task.model';
import { DELETE_TASK_MUTATION, UPDATE_TASK_MUTATION } from './task.mutations';
import { GET_TASK_DETAILS_QUERY } from './task.queries';

const TODAY_TASKS_ENDPOINT = '/mocks/today-tasks.json';
const CALENDAR_EVENTS_ENDPOINT = '/mocks/calendar-events.json';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private readonly http = inject(HttpClient);
  private readonly injector = inject(Injector);

  getTaskDetails(taskId: number): Observable<TaskDetail> {
    return this.injector.get(Apollo)
      .query<GetTaskDetailsResult, { taskId: number }>({
        query: GET_TASK_DETAILS_QUERY,
        variables: { taskId },
      })
      .pipe(
        map(({ data }) => {
          if (!data?.taskDetail) {
            throw new Error('Task details response is missing.');
          }

          return data.taskDetail;
        }),
      );
  }

  getTodayTasks(): Observable<TaskListResponse> {
    return this.http.get<TaskListResponse>(TODAY_TASKS_ENDPOINT);
  }

  updateTask(taskId: number, changes: UpdateTaskInput): Observable<UpdatedTask> {
    return this.injector
      .get(Apollo)
      .mutate<UpdateTaskResult, { taskId: number; changes: UpdateTaskInput }>({
        mutation: UPDATE_TASK_MUTATION,
        variables: { taskId, changes },
      })
      .pipe(
        map(({ data }) => {
          if (!data?.updateTask) {
            throw new Error('Update task response is missing.');
          }

          return data.updateTask;
        }),
      );
  }

  deleteTask(taskId: number): Observable<boolean> {
    return this.injector
      .get(Apollo)
      .mutate<DeleteTaskResult, { taskId: number }>({
        mutation: DELETE_TASK_MUTATION,
        variables: { taskId },
        update: (cache, { data }) => {
          if (!data?.deleteTask) return;
          cache.evict({ fieldName: 'lists' });
          cache.evict({ fieldName: 'taskDetail', args: { taskId } });
        },
      })
      .pipe(
        map(({ data }) => {
          if (data?.deleteTask == null) {
            throw new Error('Delete task response is missing.');
          }

          return data.deleteTask;
        }),
      );
  }

  getCalendarEvents(): Observable<CalendarEventsResponse> {
    return this.http.get<CalendarEventsResponse>(CALENDAR_EVENTS_ENDPOINT);
  }
}
