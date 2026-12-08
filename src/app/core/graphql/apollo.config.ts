import { inject } from '@angular/core';
import { provideApollo } from 'apollo-angular';
import { HttpLink } from 'apollo-angular/http';
import { InMemoryCache } from '@apollo/client';

import { environment } from '../../../environments/environment';

export const apolloProvider = provideApollo(() => {
  const httpLink = inject(HttpLink);

  return {
    link: httpLink.create({
      uri: environment.graphqlUrl,
    }),
    cache: new InMemoryCache(),
  };
});
