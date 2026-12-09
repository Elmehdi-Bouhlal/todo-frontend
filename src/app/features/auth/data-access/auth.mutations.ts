import { gql } from 'apollo-angular';

export const REGISTER_MUTATION = gql`
  mutation Register($input: RegistrationInput!) {
    register(inputRg: $input) {
      username
    }
  }
`;

export const LOGIN_MUTATION = gql`
  mutation Login($input: LoginInput!) {
    login(inputLogin: $input) {
      username
    }
  }
`;

export const LOGOUT_MUTATION = gql`
  mutation Logout {
    logout
  }
`;
