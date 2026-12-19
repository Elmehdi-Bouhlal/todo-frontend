import type { List } from '../../lists/models/list.model';

export interface TaskListSummary {
  id: string;
  label: string;
  color: string;
}

export interface TaskTag {
  id: string;
  label: string;
}

export interface TaskSubtask {
  id: string;
  title: string;
  completed: boolean;
}

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  dueDate?: string;
  subtaskCount?: number;
  list?: TaskListSummary;
}

export interface TaskDetails extends Task {
  description: string;
  dueDate: string;
  favorite: boolean;
  list: TaskListSummary;
  tags: readonly TaskTag[];
  subtasks: readonly TaskSubtask[];
}

export interface TaskDetail {
  id: string;
  title: string;
  description: string;
  isCompleted: boolean;
  favorite: boolean;
  createdAt: string;
  dueDate: string | null;
  list: TaskListSummary | null;
  tags: readonly TaskTag[];
  subtasks: readonly TaskDetailSubtask[];
}

export interface TaskDetailSubtask {
  id: string;
  title: string;
  isCompleted: boolean;
  createdAt: string;
}

export interface GetTaskDetailsResult {
  taskDetail: TaskDetail;
}

export interface UpdateTaskInput {
  title?: string;
  description?: string;
  isCompleted?: boolean;
  favorite?: boolean;
  dueDate?: string | null;
  listId?: number | null;
  tagIds?: number[];
}

export interface TaskUpdateRequest {
  taskId: string;
  changes: UpdateTaskInput;
  destination?: List;
}

export type UpdatedTask = Pick<
  TaskDetail,
  'id' | 'title' | 'description' | 'isCompleted' | 'favorite' | 'dueDate'
>;

export interface UpdateTaskResult {
  updateTask: UpdatedTask;
}

export interface DeleteTaskResult {
  deleteTask: boolean;
}

export interface UpcomingTask extends TaskDetails {
  dueInDays: number;
}

export interface TaskGroup<TTask extends Task = Task> {
  id: string;
  title: string;
  dateLabel: string;
  tasks: readonly TTask[];
}

export interface TaskGroupsResponse<TTask extends Task = Task> {
  groups: readonly TaskGroup<TTask>[];
}

export interface TaskListResponse<TTask extends Task = Task> {
  tasks: readonly TTask[];
}

export interface TaskCompletionChange {
  taskId: string;
  completed: boolean;
}

export interface TaskCalendarEvent {
  id: string;
  title: string;
  date: string;
  color: string;
}

export interface CalendarEventsResponse {
  events: readonly TaskCalendarEvent[];
}
