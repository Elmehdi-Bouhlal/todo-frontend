import { TestBed } from '@angular/core/testing';
import { Apollo } from 'apollo-angular';
import { firstValueFrom, of } from 'rxjs';
import { GET_LISTS_WITH_TASKS_QUERY } from './list.queries';
import { ListService } from './list.service';

describe('ListService', () => {
  let service: ListService;
  const query = vi.fn();

  beforeEach(() => {
    query.mockReset();
    TestBed.configureTestingModule({ providers: [{ provide: Apollo, useValue: { query } }] });
    service = TestBed.inject(ListService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('loads lists with their tasks through Apollo', async () => {
    const lists = [
      {
        id: '1',
        label: 'Work',
        color: '#0e7490',
        tasks: [{ id: '2', title: 'Review notes', isCompleted: false, dueDate: null, favorite: false }],
      },
    ];
    query.mockReturnValue(of({ data: { lists } }));

    await expect(firstValueFrom(service.getListsWithTasks())).resolves.toEqual(lists);
    expect(query).toHaveBeenCalledWith({ query: GET_LISTS_WITH_TASKS_QUERY });
  });
});
