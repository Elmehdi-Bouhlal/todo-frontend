import { formatDate } from '@angular/common';
import type { SelectedDateRange } from '../../../shared/ui/date-picker/date-picker';
import type { TaskDueDateRange } from '../../lists/models/list.model';
import type { UpcomingFilter, UpcomingFilterId } from './upcoming.model';

export const UPCOMING_FILTERS: readonly UpcomingFilter[] = [
  { id: 'all', label: 'All' },
  { id: 'next-7-days', label: 'Next 7 Days' },
  { id: 'next-30-days', label: 'Next 30 Days' },
  { id: 'later', label: 'Later' },
  { id: 'custom', label: 'Custom' },
];

export function getUpcomingPeriod(
  filter: UpcomingFilterId,
  range?: SelectedDateRange,
): TaskDueDateRange | undefined {
  if (filter === 'all') return undefined;
  if (filter === 'custom') {
    return range ? { fromDate: dateString(range.start), toDate: dateString(range.end) } : undefined;
  }

  const today = new Date();
  const boundary = new Date(today);
  const days = filter === 'next-7-days' ? 7 : filter === 'next-30-days' ? 30 : 31;
  boundary.setDate(boundary.getDate() + days);

  return filter === 'later'
    ? { fromDate: dateString(boundary) }
    : { fromDate: dateString(today), toDate: dateString(boundary) };
}

function dateString(date: Date): string {
  return formatDate(date, 'yyyy-MM-dd', 'en-US');
}
