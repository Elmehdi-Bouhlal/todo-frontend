import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { Apollo } from 'apollo-angular';
import { firstValueFrom, of } from 'rxjs';
import { GET_TASK_DETAILS_QUERY } from './task.queries';
import { TaskService } from './task.service';

describe('TaskService', () => {
  let service: TaskService;
  const query = vi.fn();

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: Apollo, useValue: { query } },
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
});
