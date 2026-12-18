import { gql } from 'apollo-angular';

export const GET_LISTS_WITH_TASKS_QUERY = gql`
  query GetListsWithTasks {
    lists {
      id
      label
      color
      tasks(pagination: { offset: 0, limit: 10 }) {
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
