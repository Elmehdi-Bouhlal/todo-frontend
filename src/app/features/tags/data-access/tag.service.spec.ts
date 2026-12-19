import { TestBed } from '@angular/core/testing';
import { Apollo } from 'apollo-angular';
import { firstValueFrom, of } from 'rxjs';
import { CREATE_TAG_MUTATION } from './tag.mutations';
import { GET_MY_TAGS_QUERY } from './tag.queries';
import { TagService } from './tag.service';

describe('TagService', () => {
  it('fetches the current user’s tags and returns the list', async () => {
    const tags = [{ id: '1', label: 'Shopping' }];
    const query = vi.fn(() => of({ data: { myTags: tags } }));
    TestBed.configureTestingModule({ providers: [{ provide: Apollo, useValue: { query } }] });
    const service = TestBed.inject(TagService);

    await expect(firstValueFrom(service.getMyTags())).resolves.toEqual(tags);
    expect(query).toHaveBeenCalledWith({ query: GET_MY_TAGS_QUERY, fetchPolicy: 'network-only' });
  });

  it('creates a tag with the supplied label and returns it', async () => {
    const tag = { id: '1', label: 'Shopping' };
    const mutate = vi.fn(() => of({ data: { createTag: tag } }));
    TestBed.configureTestingModule({ providers: [{ provide: Apollo, useValue: { mutate } }] });
    const service = TestBed.inject(TagService);

    await expect(firstValueFrom(service.createTag('Shopping'))).resolves.toEqual(tag);
    expect(mutate).toHaveBeenCalledWith({
      mutation: CREATE_TAG_MUTATION,
      variables: { label: 'Shopping' },
    });
  });
});
