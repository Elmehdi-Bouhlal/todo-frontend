import type { ReviewSlide } from './review.model';

export const REVIEW_SLIDES: readonly ReviewSlide[] = [
  {
    id: 'today',
    src: '/images/home/preview-dashboard.webp',
    alt: 'Today view with task list, navigation, and task details',
    step: '01',
    title: 'Plan your day',
    description: 'See priorities and edit every task without losing context.',
    rotation: 0,
    scale: 1,
    annotations: {
      navigation: 'Navigate tasks, lists, and tags from one place.',
      primary: 'Keep the day’s priorities visible at a glance.',
      details: 'Edit details and subtasks without leaving the view.',
    },
  },
  {
    id: 'calendar',
    src: '/images/home/preview-dashboard-2.webp',
    alt: 'Calendar view with monthly events and event details',
    step: '02',
    title: 'See the whole month',
    description: 'Move from daily tasks to a clear calendar overview.',
    rotation: 2.5,
    scale: 0.96,
    annotations: {
      navigation: 'Switch views while keeping lists and tags close.',
      primary: 'See scheduled work across the entire month.',
      details: 'Review event notes, timing, and tags together.',
    },
  },
  {
    id: 'sticky-wall',
    src: '/images/home/preview-dashboard-3.webp',
    alt: 'Sticky Wall view with colorful notes and note editor',
    step: '03',
    title: 'Capture every idea',
    description: 'Keep plans, reminders, and useful resources in view.',
    rotation: -2.25,
    scale: 0.94,
    annotations: {
      navigation: 'Move between tasks, calendars, and visual notes.',
      primary: 'Organize ideas with clear, colorful sticky notes.',
      details: 'Create new notes and choose their visual category.',
    },
  },
];
