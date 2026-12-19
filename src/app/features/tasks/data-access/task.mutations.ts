import { gql } from 'apollo-angular';

export const UPDATE_TASK_MUTATION = gql`
  mutation UpdateTask($taskId: Int!, $changes: UpdateTaskInput!) {
    updateTask(taskId: $taskId, changes: $changes) {
      id
      title
      description
      isCompleted
      favorite
      dueDate
    }
  }
`;

export const DELETE_TASK_MUTATION = gql`
  mutation DeleteTask($taskId: Int!) {
    deleteTask(taskId: $taskId)
  }
`;
