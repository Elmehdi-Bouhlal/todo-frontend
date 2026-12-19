import { gql } from 'apollo-angular';

export const GET_TASK_DETAILS_QUERY = gql`
  query GetTaskDetails($taskId: Int!) {
    taskDetail(taskId: $taskId) {
      id
      title
      description
      isCompleted
      favorite
      createdAt
      dueDate
      list {
        id
        label
        color
      }
      tags {
        id
        label
      }
      subtasks {
        id
        title
        isCompleted
        createdAt
      }
    }
  }
`;
