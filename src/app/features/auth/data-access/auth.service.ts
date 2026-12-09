import { inject, Injectable } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { map, type Observable } from 'rxjs';

import { LOGIN_MUTATION, LOGOUT_MUTATION, REGISTER_MUTATION } from './auth.mutations';
import type {
  RegisterInput,
  RegisterMutationResult,
  LoginInput,
  LoginMutationResult,
} from '../models/register.model';
import { AuthUser, MeQueryResult } from '../models/user.model';
import { ME_QUERY } from './auth.queries';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly apollo = inject(Apollo);

  register(input: RegisterInput): Observable<RegisterMutationResult['register']> {
    return this.apollo
      .mutate<RegisterMutationResult, { input: RegisterInput }>({
        mutation: REGISTER_MUTATION,
        variables: { input },
        fetchPolicy: 'no-cache',
      })
      .pipe(
        map(({ data }) => {
          if (!data?.register) {
            throw new Error('Registration response is missing.');
          }

          return data.register;
        }),
      );
  }

  login(input: LoginInput): Observable<LoginMutationResult['login']> {
    return this.apollo
      .mutate<LoginMutationResult, { input: LoginInput }>({
        mutation: LOGIN_MUTATION,
        variables: { input },
        fetchPolicy: 'no-cache',
      })
      .pipe(
        map(({ data }) => {
          if (!data?.login) {
            throw new Error('Login response is missing.');
          }

          return data.login;
        }),
      );
  }

  logout(): Observable<boolean> {
    return this.apollo
      .mutate<{ logout: boolean }>({
        mutation: LOGOUT_MUTATION,
        fetchPolicy: 'no-cache',
      })
      .pipe(
        map(({ data }) => {
          if (data?.logout == null) {
            throw new Error('Logout response is missing.');
          }

          return data.logout;
        }),
      );
  }

  getCurrentUser(): Observable<AuthUser | null> {
    return this.apollo
      .query<MeQueryResult>({
        query: ME_QUERY,
        fetchPolicy: 'network-only',
      })
      .pipe(map(({ data }) => data?.me ?? null));
  }
}
