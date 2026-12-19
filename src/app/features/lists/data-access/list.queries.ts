import { gql } from 'apollo-angular';

export const GET_LIST_OPTIONS_QUERY = gql`
  query GetListOptions {
    lists {
      id
      label
      color
    }
  }
`;

export const GET_LISTS_WITH_TASKS_QUERY = gql`
  query GetListsWithTasks($period: TaskDueDateRange) {
    lists(dueDateRange: $period) {
      id
      label
      color
      tasks(filters: { dueDateRange: $period }, pagination: { offset: 0, limit: 10 }) {
        id
        title
        isCompleted
        dueDate
        favorite
        tags {
          id
          label
        }
      }
    }
  }
`;
