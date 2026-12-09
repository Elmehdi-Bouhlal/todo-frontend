export interface RegisterInput {
  username: string;
  email: string;
  password: string;
}

export interface RegisterMutationResult {
  register: {
    id: number;
    username: string;
    email: string;
  };
}

export interface LoginMutationResult {
  login: {
    id: number;
    username: string;
    email: string;
  };
}

export interface LoginInput {
  email: string;
  password: string;
}

