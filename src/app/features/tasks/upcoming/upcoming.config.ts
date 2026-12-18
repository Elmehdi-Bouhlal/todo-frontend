import type { UpcomingFilter } from './upcoming.model';

export const UPCOMING_FILTERS: readonly UpcomingFilter[] = [
  { id: 'all', label: 'All' },
  { id: 'next-7-days', label: 'Next 7 Days' },
  { id: 'next-30-days', label: 'Next 30 Days' },
  { id: 'later', label: 'Later' },
  { id: 'custom', label: 'Custom' },
];
