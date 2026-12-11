export interface AuthFlow {
  id: string;
  is_pending?: boolean;
}

export interface AllauthResponse {
  status: number;
  meta?: { is_authenticated?: boolean };
  data?: { flows?: AuthFlow[] };
}

export type AuthOutcome = 'authenticated' | 'verify_email' | 'guest';
