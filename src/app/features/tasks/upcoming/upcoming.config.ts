import type {
  UpcomingFilter,
  UpcomingPageState,
} from './upcoming.model';

export const UPCOMING_FILTERS: readonly UpcomingFilter[] = [
  { id: 'all', label: 'All' },
  { id: 'next-7-days', label: 'Next 7 Days' },
  { id: 'next-30-days', label: 'Next 30 Days' },
  { id: 'later', label: 'Later' },
  { id: 'custom', label: 'Custom' },
];

export const UPCOMING_INITIAL_STATE: UpcomingPageState = {
  data: null,
  loading: true,
  error: false,
};
