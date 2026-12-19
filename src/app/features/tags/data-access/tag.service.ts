import { inject, Service } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { map, type Observable } from 'rxjs';
import type { CreateTagResult, GetMyTagsResult, Tag } from '../models/tag.model';
import { CREATE_TAG_MUTATION } from './tag.mutations';
import { GET_MY_TAGS_QUERY } from './tag.queries';

@Service()
export class TagService {
  private readonly apollo = inject(Apollo);

  getMyTags(): Observable<readonly Tag[]> {
    return this.apollo
      .query<GetMyTagsResult>({ query: GET_MY_TAGS_QUERY, fetchPolicy: 'network-only' })
      .pipe(
        map(({ data }) => {
          if (!data?.myTags) {
            throw new Error('Tags response is missing.');
          }

          return data.myTags;
        }),
      );
  }

  createTag(label: string): Observable<Tag> {
    return this.apollo
      .mutate<CreateTagResult, { label: string }>({
        mutation: CREATE_TAG_MUTATION,
        variables: { label },
      })
      .pipe(
        map(({ data }) => {
          if (!data?.createTag) {
            throw new Error('Create tag response is missing.');
          }

          return data.createTag;
        }),
      );
  }
}
