import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Subject } from 'rxjs';
import { GlobalLoadingService } from '../../../shared/ui/global-spinner/global-loading.service';
import { ListService } from '../../lists/data-access/list.service';
import type { ListWithTasks } from '../../lists/models/list.model';
import { Upcoming } from './upcoming';

describe('Upcoming', () => {
  let component: Upcoming;
  let fixture: ComponentFixture<Upcoming>;
  let response: Subject<readonly ListWithTasks[]>;
  const getListsWithTasks = vi.fn(() => response);

  beforeEach(async () => {
    response = new Subject();
    await TestBed.configureTestingModule({
      imports: [Upcoming],
      providers: [provideRouter([]), { provide: ListService, useValue: { getListsWithTasks } }],
    }).compileComponents();

    fixture = TestBed.createComponent(Upcoming);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('tracks loading and shows the returned tasks under their list name', async () => {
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
  });
});
