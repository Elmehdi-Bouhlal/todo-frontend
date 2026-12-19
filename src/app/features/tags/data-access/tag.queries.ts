import { gql } from 'apollo-angular';

export const GET_MY_TAGS_QUERY = gql`
  query GetMyTags {
    myTags(pagination: { offset: 0, limit: 10 }) {
      id
      label
    }
  }
`;
