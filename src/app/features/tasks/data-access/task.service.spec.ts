import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { Apollo } from 'apollo-angular';
import { firstValueFrom, of } from 'rxjs';
import { DELETE_TASK_MUTATION, UPDATE_TASK_MUTATION } from './task.mutations';
import { GET_TASK_DETAILS_QUERY } from './task.queries';
import { TaskService } from './task.service';

describe('TaskService', () => {
  let service: TaskService;
  const query = vi.fn();
  const mutate = vi.fn();

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: Apollo, useValue: { query, mutate } },
      ],
    });

    service = TestBed.inject(TaskService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('requests task details by ID and returns the task', async () => {
    const task = {
      id: '6',
      title: 'Review notes',
      description: '',
      isCompleted: false,
      favorite: false,
      createdAt: '2026-12-19T10:00:00Z',
      dueDate: null,
      list: null,
      tags: [],
      subtasks: [],
    };
    query.mockReturnValue(of({ data: { taskDetail: task } }));

    await expect(firstValueFrom(service.getTaskDetails(6))).resolves.toEqual(task);
    expect(query).toHaveBeenCalledWith({ query: GET_TASK_DETAILS_QUERY, variables: { taskId: 6 } });
  });

  it('sends only the supplied changes and returns the updated task', async () => {
    const changes = { isCompleted: true, dueDate: null };
    const task = {
      id: '6',
      title: 'Review notes',
      description: '',
      favorite: false,
      ...changes,
    };
    mutate.mockReturnValue(of({ data: { updateTask: task } }));

    await expect(firstValueFrom(service.updateTask(6, changes))).resolves.toEqual(task);
    expect(mutate).toHaveBeenCalledWith({
      mutation: UPDATE_TASK_MUTATION,
      variables: { taskId: 6, changes },
    });
  });

  it.each([true, false])('returns the delete result %s for the requested task', async (deleted) => {
    mutate.mockReturnValue(of({ data: { deleteTask: deleted } }));

    await expect(firstValueFrom(service.deleteTask(6))).resolves.toBe(deleted);
    expect(mutate).toHaveBeenLastCalledWith({
      mutation: DELETE_TASK_MUTATION,
      variables: { taskId: 6 },
      update: expect.any(Function),
    });

    const evict = vi.fn();
    mutate.mock.lastCall![0].update({ evict }, { data: { deleteTask: deleted } });
    if (deleted) {
      expect(evict).toHaveBeenCalledWith({ fieldName: 'lists' });
      expect(evict).toHaveBeenCalledWith({ fieldName: 'taskDetail', args: { taskId: 6 } });
    } else {
      expect(evict).not.toHaveBeenCalled();
    }
  });
});
