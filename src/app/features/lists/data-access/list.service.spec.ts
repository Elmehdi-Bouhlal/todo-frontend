import { TestBed } from '@angular/core/testing';
import { Apollo } from 'apollo-angular';
import { firstValueFrom, of } from 'rxjs';
import { GET_LISTS_WITH_TASKS_QUERY } from './list.queries';
import { ListService } from './list.service';

describe('ListService', () => {
  let service: ListService;
  let clearStore: () => Promise<void>;
  const query = vi.fn();

  beforeEach(() => {
    query.mockReset();
    const onClearStore = (callback: () => Promise<void>) => {
      clearStore = callback;
      return () => {};
    };
    TestBed.configureTestingModule({
      providers: [{ provide: Apollo, useValue: { query, client: { onClearStore } } }],
    });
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
    expect(query).toHaveBeenCalledWith({ query: GET_LISTS_WITH_TASKS_QUERY, variables: {} });
    expect(service.lists()).toEqual(lists);

    service.updateTask(2, { isCompleted: true });
    expect(service.lists()[0].tasks[0].isCompleted).toBe(true);
    expect(lists[0].tasks[0].isCompleted).toBe(false);

    await clearStore();
    expect(service.lists()).toEqual([]);
  });

  it('passes the requested period to Apollo', async () => {
    const period = { fromDate: '2026-12-19', toDate: '2026-12-25' };
    query.mockReturnValue(of({ data: { lists: [] } }));

    await expect(firstValueFrom(service.getListsWithTasks(period))).resolves.toEqual([]);
    expect(query).toHaveBeenCalledWith({
      query: GET_LISTS_WITH_TASKS_QUERY,
      variables: { period },
    });
  });
});
