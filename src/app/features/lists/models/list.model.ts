export interface List {
  id: string | number,
  label: string,
  color?: string
}

export interface ListTask {
  id: string | number;
  title: string;
  isCompleted: boolean;
  dueDate: string | null;
  favorite: boolean;
  tags?: readonly ListTaskTag[];
}

export interface ListTaskTag {
  id: string | number;
  label: string;
}

export interface ListWithTasks extends List {
  tasks: readonly ListTask[];
}

export interface GetListsWithTasksResult {
  lists: readonly ListWithTasks[];
}

export interface GetListOptionsResult {
  lists: readonly List[];
}

export interface TaskDueDateRange {
  fromDate?: string | null;
  toDate?: string | null;
}
