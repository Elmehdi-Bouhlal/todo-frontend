import type { StickyNote } from './sticky-wall.model';

export const STICKY_NOTES: readonly StickyNote[] = [
  {
    id: 'project-ideas',
    title: 'Project Ideas',
    content: 'Collect and organize new project ideas for the next quarter.',
    theme: 'yellow',
  },
  {
    id: 'team-meeting',
    title: 'Team Meeting',
    content: 'Discuss progress and upcoming tasks with the team on Friday.',
    theme: 'blue',
  },
  {
    id: 'resources',
    title: 'Resources',
    content: 'List useful links, tools, and references for the project.',
    theme: 'green',
  },
  {
    id: 'reminder',
    title: 'Reminder',
    content: 'Renew the driver’s license before the due date.',
    theme: 'pink',
  },
  {
    id: 'goals',
    title: 'Goals',
    content: 'Review and update personal and team goals for this month.',
    theme: 'purple',
  },
  {
    id: 'to-explore',
    title: 'To Explore',
    content: 'Check out new design tools and productivity apps.',
    theme: 'orange',
  },
  {
    id: 'research',
    title: 'Research',
    content: 'Compare the latest planning methods for the next workshop.',
    theme: 'blue',
  },
  {
    id: 'weekly-focus',
    title: 'Weekly Focus',
    content: 'Finish the calendar flow and prepare the next release.',
    theme: 'green',
  },
];
