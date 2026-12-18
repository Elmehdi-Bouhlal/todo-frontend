export type UpcomingFilterId =
  | 'all'
  | 'next-7-days'
  | 'next-30-days'
  | 'custom'
  | 'later';

export interface UpcomingFilter {
  id: UpcomingFilterId;
  label: string;
}
