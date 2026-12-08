declare const BACKEND_API: string;

export const environment = {
  production: true,
  backend: BACKEND_API,
  graphqlUrl: `${BACKEND_API}/graphql/`,
};
