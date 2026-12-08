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
