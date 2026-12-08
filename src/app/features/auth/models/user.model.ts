export interface AuthUser {
  id: number;
  username: string;
  email: string;
}

export interface MeQueryResult {
  me: AuthUser | null;
}