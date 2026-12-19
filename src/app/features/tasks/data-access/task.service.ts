import { HttpClient } from '@angular/common/http';
import { Injectable, Injector, inject } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { map, type Observable } from 'rxjs';
import type {
  CalendarEventsResponse,
  GetTaskDetailsResult,
  TaskDetail,
  TaskListResponse,
} from '../models/task.model';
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

  getCalendarEvents(): Observable<CalendarEventsResponse> {
    return this.http.get<CalendarEventsResponse>(CALENDAR_EVENTS_ENDPOINT);
  }
}
