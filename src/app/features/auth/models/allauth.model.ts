import type { AuthUser } from './user.model';

export type AuthOutcome = 'authenticated' | 'verify_email' | 'guest';

export type AuthResult =
  { outcome: 'authenticated'; user: AuthUser } | { outcome: 'verify_email' | 'guest'; user: null };

export interface AllauthResponse {
  status: number;

  data?: {
    user?: {
      id: number;
      username: string;
      email?: string;
      display?: string;
      has_usable_password?: boolean;
    };

    flows?: {
      id: string;
      is_pending?: boolean;
    }[];
  };

  meta?: {
    is_authenticated?: boolean;
  };
}
