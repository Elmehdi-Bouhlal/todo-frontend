import type { CalendarEventsResponse } from '../models/task.model';

export interface CalendarPageState {
  data: CalendarEventsResponse | null;
  loading: boolean;
  error: boolean;
}
