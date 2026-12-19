import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { Apollo } from 'apollo-angular';
import { Subject } from 'rxjs';
import { DatePicker } from '../../../shared/ui/date-picker/date-picker';
import { GlobalLoadingService } from '../../../shared/ui/global-spinner/global-loading.service';
import { ListService } from '../../lists/data-access/list.service';
import type { GetListsWithTasksResult } from '../../lists/models/list.model';
import { GET_LISTS_WITH_TASKS_QUERY } from '../../lists/data-access/list.queries';
import { TaskService } from '../data-access/task.service';
import type { TaskDetail } from '../models/task.model';
import { Upcoming } from './upcoming';

describe('Upcoming', () => {
  let component: Upcoming;
  let fixture: ComponentFixture<Upcoming>;
  let response: Subject<{ data: GetListsWithTasksResult }>;
  let taskDetails: Subject<TaskDetail>;
  const query = vi.fn(() => response);
  const getTaskDetails = vi.fn(() => taskDetails);

  beforeEach(async () => {
    response = new Subject();
    taskDetails = new Subject();
    await TestBed.configureTestingModule({
      imports: [Upcoming],
      providers: [
        provideRouter([]),
        { provide: Apollo, useValue: { query, client: { onClearStore: () => () => {} } } },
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

  it('sends preset and custom date ranges to Apollo', () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date(2026, 11, 19, 12));

    try {
      const host: HTMLElement = fixture.nativeElement;
      const filters = [...host.querySelectorAll<HTMLButtonElement>('[aria-label="Due date filters"] > button')];
      const select = (label: string) => filters.find((button) => button.textContent.trim() === label)!.click();
      const expectPeriod = (period: { fromDate: string; toDate?: string }) => {
        expect(query).toHaveBeenLastCalledWith({
          query: GET_LISTS_WITH_TASKS_QUERY,
          variables: { period },
        });
      };

      select('Next 7 Days');
      expectPeriod({ fromDate: '2026-12-19', toDate: '2026-12-26' });
      select('Next 30 Days');
      expectPeriod({ fromDate: '2026-12-19', toDate: '2027-01-18' });
      select('Later');
      expectPeriod({ fromDate: '2027-01-19' });

      const picker: DatePicker = fixture.debugElement.query(By.directive(DatePicker)).componentInstance;
      picker.dateRangeChange.emit({ start: new Date(2026, 11, 22), end: new Date(2026, 11, 25) });
      expectPeriod({ fromDate: '2026-12-22', toDate: '2026-12-25' });

      select('All');
      expect(query).toHaveBeenLastCalledWith({ query: GET_LISTS_WITH_TASKS_QUERY, variables: {} });
    } finally {
      vi.useRealTimers();
    }
  });

  it('tracks loading for the list and for the selected task details', async () => {
    const host: HTMLElement = fixture.nativeElement;
    const loading = TestBed.inject(GlobalLoadingService);
    expect(query).toHaveBeenCalled();
    expect(loading.loading()).toBe(true);
    expect(host.querySelector('[aria-label="Loading upcoming tasks"]')).not.toBeNull();

    response.next({
      data: {
        lists: [
          {
            id: 1,
            label: 'Work',
            tasks: [
              { id: 2, title: 'Review notes', isCompleted: true, dueDate: null, favorite: false },
            ],
          },
        ],
      },
    });
    response.complete();
    await fixture.whenStable();

    expect(loading.loading()).toBe(false);
    await vi.waitFor(() => {
      expect(host.querySelector('h2')?.textContent).toContain('Work');
      expect(host.querySelector('p.line-through')?.textContent).toContain('Review notes');
    });

    host
      .querySelector<HTMLButtonElement>('button[aria-label="Mark Review notes incomplete"]')!
      .click();
    expect(TestBed.inject(ListService).lists()[0].tasks[0].isCompleted).toBe(false);

    host.querySelector<HTMLButtonElement>('button[aria-label="Open Review notes"]')!.click();
    await fixture.whenStable();
    expect(getTaskDetails).toHaveBeenCalledWith(2);
    expect(loading.loading()).toBe(true);
    expect(host.querySelector('h2')?.textContent).toContain('Work');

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
