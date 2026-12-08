import {
  ChangeDetectionStrategy,
  Component,
  ViewEncapsulation,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import {
  FullCalendarComponent,
  FullCalendarModule,
} from '@fullcalendar/angular';
import {
  LucideChevronLeft,
  LucideChevronRight,
  LucideEllipsisVertical,
  LucideStar,
  LucideTrash,
} from '@lucide/angular';
import type { DatesSetInfo, EventInput } from 'fullcalendar';
import { catchError, map, of, startWith } from 'rxjs';
import { TaskService } from '../data-access/task.service';
import {
  CALENDAR_INITIAL_STATE,
  createCalendarOptions,
} from './calendar.config';
import type { CalendarPageState } from './calendar.model';

@Component({
  imports: [
    FullCalendarModule,
    LucideChevronLeft,
    LucideChevronRight,
    LucideEllipsisVertical,
    LucideStar,
    LucideTrash,
  ],
  selector: 'app-calendar',
  styleUrl: './calendar.css',
  templateUrl: './calendar.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class Calendar {
  private readonly taskService = inject(TaskService);
  private readonly calendar = viewChild<FullCalendarComponent>('calendar');

  protected readonly monthTitle = signal('March 2022');
  protected readonly state = toSignal(
    this.taskService.getCalendarEvents().pipe(
      map(
        (data): CalendarPageState => ({
          data,
          loading: false,
          error: false,
        }),
      ),
      startWith(CALENDAR_INITIAL_STATE),
      catchError(() =>
        of<CalendarPageState>({
          data: null,
          loading: false,
          error: true,
        }),
      ),
    ),
    { initialValue: CALENDAR_INITIAL_STATE },
  );
  protected readonly events = computed<EventInput[]>(() =>
    (this.state().data?.events ?? []).map((event) => ({
      id: event.id,
      title: event.title,
      start: event.date,
      allDay: true,
      extendedProps: { color: event.color },
    })),
  );
  protected readonly calendarOptions = createCalendarOptions(
    (info: DatesSetInfo) => this.monthTitle.set(info.view.title),
  );

  protected showPreviousMonth(): void {
    this.calendar()?.getApi().prev();
  }

  protected showNextMonth(): void {
    this.calendar()?.getApi().next();
  }
}
