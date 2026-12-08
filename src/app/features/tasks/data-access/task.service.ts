import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import type { Observable } from 'rxjs';
import type {
  CalendarEventsResponse,
  TaskGroupsResponse,
  TaskListResponse,
  UpcomingTask,
} from '../models/task.model';

const UPCOMING_TASKS_ENDPOINT = '/mocks/upcoming-tasks.json';
const TODAY_TASKS_ENDPOINT = '/mocks/today-tasks.json';
const CALENDAR_EVENTS_ENDPOINT = '/mocks/calendar-events.json';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private readonly http = inject(HttpClient);

  getUpcomingTasks(): Observable<TaskGroupsResponse<UpcomingTask>> {
    return this.http.get<TaskGroupsResponse<UpcomingTask>>(
      UPCOMING_TASKS_ENDPOINT,
    );
  }

  getTodayTasks(): Observable<TaskListResponse> {
    return this.http.get<TaskListResponse>(TODAY_TASKS_ENDPOINT);
  }

  getCalendarEvents(): Observable<CalendarEventsResponse> {
    return this.http.get<CalendarEventsResponse>(CALENDAR_EVENTS_ENDPOINT);
  }
}
