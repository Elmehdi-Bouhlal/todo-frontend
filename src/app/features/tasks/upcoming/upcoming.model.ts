import type {
  TaskGroupsResponse,
  UpcomingTask,
} from '../models/task.model';

export type UpcomingFilterId =
  | 'all'
  | 'next-7-days'
  | 'next-30-days'
  | 'custom'
  | 'later';

export interface UpcomingFilter {
  id: UpcomingFilterId;
  label: string;
}

export interface UpcomingPageState {
  data: TaskGroupsResponse<UpcomingTask> | null;
  loading: boolean;
  error: boolean;
}
