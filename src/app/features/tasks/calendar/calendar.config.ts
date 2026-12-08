import type { CalendarOptions } from '@fullcalendar/angular';
import dayGridPlugin from '@fullcalendar/angular/daygrid';
import themePlugin from '@fullcalendar/angular/themes/monarch';
import type { DatesSetInfo } from 'fullcalendar';
import type { CalendarPageState } from './calendar.model';

export const CALENDAR_INITIAL_STATE: CalendarPageState = {
  data: null,
  loading: true,
  error: false,
};

export function createCalendarOptions(
  handleDatesSet: (info: DatesSetInfo) => void,
): CalendarOptions {
  return {
    initialView: 'dayGridMonth',
    initialDate: '2022-03-01',
    now: '2022-03-22',
    plugins: [themePlugin, dayGridPlugin],
    headerToolbar: false,
    firstDay: 0,
    fixedWeekCount: true,
    showNonCurrentDates: true,
    displayEventTime: false,
    dayMaxEvents: 2,
    height: 'auto',
    aspectRatio: 1.55,
    datesSet: handleDatesSet,
  };
}
