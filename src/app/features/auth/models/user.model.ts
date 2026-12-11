export interface AuthUser {
  id: string | number;
  username: string;
  email: string;
}

export interface MeQueryResult {
  me: AuthUser | null;
}
