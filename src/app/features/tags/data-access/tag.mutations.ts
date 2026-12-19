import { gql } from 'apollo-angular';

export const CREATE_TAG_MUTATION = gql`
  mutation CreateTag($label: String!) {
    createTag(label: $label) {
      id
      label
    }
  }
`;
