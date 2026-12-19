import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatCalendarHarness } from '@angular/material/datepicker/testing';
import { MatSelectHarness } from '@angular/material/select/testing';
import { By } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { Apollo } from 'apollo-angular';
import { of, Subject } from 'rxjs';
import { NotificationService } from '../../../core/notifications/notification.service';
import { DatePicker } from '../../../shared/ui/date-picker/date-picker';
import { GlobalLoadingService } from '../../../shared/ui/global-spinner/global-loading.service';
import { ListService } from '../../lists/data-access/list.service';
import type { GetListsWithTasksResult } from '../../lists/models/list.model';
import { GET_LIST_OPTIONS_QUERY, GET_LISTS_WITH_TASKS_QUERY } from '../../lists/data-access/list.queries';
import { TaskService } from '../data-access/task.service';
import type { TaskDetail, UpdatedTask } from '../models/task.model';
import { Upcoming } from './upcoming';

describe('Upcoming', () => {
  let component: Upcoming;
  let fixture: ComponentFixture<Upcoming>;
  let response: Subject<{ data: GetListsWithTasksResult }>;
  let taskDetails: Subject<TaskDetail>;
  let taskUpdate: Subject<UpdatedTask>;
  const personalList = { id: '3', label: 'Personal', color: '#0e7490' };
  const query = vi.fn(({ query }: { query: unknown }) =>
    query === GET_LIST_OPTIONS_QUERY ? of({ data: { lists: [personalList] } }) : response,
  );
  const getTaskDetails = vi.fn(() => taskDetails);
  const updateTask = vi.fn(() => taskUpdate);

  beforeEach(async () => {
    response = new Subject();
    taskDetails = new Subject();
    taskUpdate = new Subject();
    await TestBed.configureTestingModule({
      imports: [Upcoming],
      providers: [
        provideRouter([]),
        { provide: Apollo, useValue: { query, client: { onClearStore: () => () => {} } } },
        { provide: TaskService, useValue: { getTaskDetails, updateTask } },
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

  it('tracks loading for the list, task details, and task updates', async () => {
    const host: HTMLElement = fixture.nativeElement;
    const loading = TestBed.inject(GlobalLoadingService);
    const notifications = TestBed.inject(NotificationService);
    const success = vi.spyOn(notifications, 'success').mockImplementation(() => {});
    const error = vi.spyOn(notifications, 'error').mockImplementation(() => {});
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

    const loadedTask: TaskDetail = {
      id: '2',
      title: 'Review notes',
      description: 'Check the release plan.',
      isCompleted: true,
      favorite: false,
      createdAt: '2026-12-19T10:00:00Z',
      dueDate: '2026-12-20T00:00:00Z',
      list: null,
      tags: [],
      subtasks: [],
    };
    taskDetails.next(loadedTask);
    taskDetails.complete();
    await vi.waitFor(() => {
      expect(document.querySelector<HTMLTextAreaElement>('app-task-form textarea')?.value).toBe(
        'Check the release plan.',
      );
    });
    expect(loading.loading()).toBe(false);

    const form = document.querySelector<HTMLFormElement>('app-task-form form')!;
    const title = form.querySelector<HTMLInputElement>('#task-title')!;
    const datePicker = form.querySelector('app-date-picker')!;
    const dueDate = datePicker.querySelector<HTMLButtonElement>('button')!;
    const dateLabel = datePicker.querySelector('[role="status"]')!;
    expect(dueDate.textContent).toContain('Pick a date');
    expect(dateLabel.textContent).toContain('Dec 20, 2026');
    title.value = '  Review launch notes  ';
    title.dispatchEvent(new Event('input', { bubbles: true }));
    dueDate.click();
    const loader = TestbedHarnessEnvironment.documentRootLoader(fixture);
    const calendar = await loader.getHarness(MatCalendarHarness);
    await calendar.selectCell({ text: '25' });
    expect(dateLabel.textContent).toContain('Dec 25, 2026');
    const listSelect = await loader.getHarness(MatSelectHarness.with({ selector: '[aria-label="Task list"]' }));
    await listSelect.open();
    await listSelect.clickOptions({ text: 'Personal' });
    form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));

    expect(updateTask).toHaveBeenCalledWith(2, {
      title: '  Review launch notes  ',
      dueDate: '2026-12-25T00:00:00Z',
      listId: 3,
    });
    expect(loading.loading()).toBe(true);

    taskUpdate.next({
      id: '2',
      title: 'Review launch notes',
      description: 'Check the release plan.',
      isCompleted: true,
      favorite: false,
      dueDate: '2026-12-25T00:00:00Z',
    });
    taskUpdate.complete();
    await vi.waitFor(() => {
      expect(host.querySelector('button[aria-label="Open Review launch notes"]')).not.toBeNull();
    });
    expect(loading.loading()).toBe(false);
    const movedList = () => TestBed.inject(ListService).lists().find((list) => list.id === personalList.id);
    expect(movedList()?.tasks[0]).toMatchObject({
      title: 'Review launch notes',
      dueDate: '2026-12-25T00:00:00Z',
      isCompleted: false,
    });
    expect(success).toHaveBeenCalledExactlyOnceWith('Task updated.');

    await vi.waitFor(() => expect(document.querySelector('app-task-form form')).toBeNull());
    taskDetails = new Subject();
    host.querySelector<HTMLButtonElement>('button[aria-label="Open Review launch notes"]')!.click();
    taskDetails.next({ ...loadedTask, title: 'Review launch notes', dueDate: '2026-12-25T00:00:00Z', list: personalList });
    taskDetails.complete();
    await vi.waitFor(() => expect(document.querySelector('app-task-form form')).not.toBeNull());

    taskUpdate = new Subject();
    const reopenedForm = document.querySelector<HTMLFormElement>('app-task-form form')!;
    const reopenedTitle = reopenedForm.querySelector<HTMLInputElement>('#task-title')!;
    reopenedTitle.value = 'A second edit';
    reopenedTitle.dispatchEvent(new Event('input', { bubbles: true }));
    reopenedForm.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    taskUpdate.error(new Error('Update failed'));

    await vi.waitFor(() => expect(error).toHaveBeenCalledExactlyOnceWith('Unable to update the task.'));
    expect(loading.loading()).toBe(false);
    expect(movedList()?.tasks[0].title).toBe('Review launch notes');
  });
});
