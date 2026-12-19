import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Subject } from 'rxjs';
import { GlobalLoadingService } from '../../../shared/ui/global-spinner/global-loading.service';
import { ListService } from '../../lists/data-access/list.service';
import type { ListWithTasks } from '../../lists/models/list.model';
import { TaskService } from '../data-access/task.service';
import type { TaskDetail } from '../models/task.model';
import { Upcoming } from './upcoming';

describe('Upcoming', () => {
  let component: Upcoming;
  let fixture: ComponentFixture<Upcoming>;
  let response: Subject<readonly ListWithTasks[]>;
  let taskDetails: Subject<TaskDetail>;
  const getListsWithTasks = vi.fn(() => response);
  const getTaskDetails = vi.fn(() => taskDetails);

  beforeEach(async () => {
    response = new Subject();
    taskDetails = new Subject();
    await TestBed.configureTestingModule({
      imports: [Upcoming],
      providers: [
        provideRouter([]),
        { provide: ListService, useValue: { getListsWithTasks } },
        { provide: TaskService, useValue: { getTaskDetails } },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Upcoming);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('tracks loading for the list and for the selected task details', async () => {
    const host: HTMLElement = fixture.nativeElement;
    const loading = TestBed.inject(GlobalLoadingService);
    expect(getListsWithTasks).toHaveBeenCalled();
    expect(loading.loading()).toBe(true);

    response.next([
      {
        id: 1,
        label: 'Work',
        tasks: [{ id: 2, title: 'Review notes', isCompleted: true, dueDate: null, favorite: false }],
      },
    ]);
    response.complete();
    await fixture.whenStable();

    expect(loading.loading()).toBe(false);
    expect(host.querySelector('h2')?.textContent).toContain('Work');
    expect(host.querySelector('p.line-through')?.textContent).toContain('Review notes');

    host.querySelector<HTMLButtonElement>('button[aria-label="Open Review notes"]')!.click();
    await fixture.whenStable();
    expect(getTaskDetails).toHaveBeenCalledWith(2);
    expect(loading.loading()).toBe(true);

    taskDetails.next({
      id: '2',
      title: 'Review notes',
      description: 'Check the release plan.',
      isCompleted: true,
      favorite: false,
      createdAt: '2026-12-19T10:00:00Z',
      dueDate: null,
      list: null,
      tags: [],
      subtasks: [],
    });
    taskDetails.complete();
    await vi.waitFor(() => {
      expect(document.querySelector<HTMLTextAreaElement>('app-task-form textarea')?.value).toBe(
        'Check the release plan.',
      );
    });
    expect(loading.loading()).toBe(false);
  });
});
