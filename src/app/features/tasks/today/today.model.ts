import type { TaskListResponse } from '../models/task.model';

export interface TodayPageState {
  data: TaskListResponse | null;
  loading: boolean;
  error: boolean;
}
