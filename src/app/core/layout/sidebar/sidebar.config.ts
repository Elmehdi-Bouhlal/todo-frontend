import {
  LucideCalendarDays,
  LucideChevronsRight,
  LucideListTodo,
  LucideLogIn,
  LucideLogOut,
  LucideSettings,
  LucideStickyNote,
  LucideUserRound,
} from '@lucide/angular';
import type {
  SidebarActionItem,
  SidebarListItem,
  SidebarTagItem,
  SidebarTaskItem,
} from './sidebar.model';

export const SIDEBAR_TASK_ITEMS: readonly SidebarTaskItem[] = [
  {
    id: 'upcoming',
    label: 'Upcoming',
    path: '/dashboard/upcoming',
    icon: LucideChevronsRight.icon,
    badge: 12,
  },
  {
    id: 'today',
    label: 'Today',
    path: '/dashboard/today',
    icon: LucideListTodo.icon,
    badge: 5,
  },
  {
    id: 'calendar',
    label: 'Calendar',
    path: '/dashboard/calendar',
    icon: LucideCalendarDays.icon,
  },
  {
    id: 'sticky-wall',
    label: 'Sticky Wall',
    path: '/dashboard/sticky-wall',
    icon: LucideStickyNote.icon,
  },
];

export const SIDEBAR_LIST_ITEMS: readonly SidebarListItem[] = [
  {
    id: 'personal',
    label: 'Personal',
    colorClass: 'bg-rose-400',
    badge: 3,
  },
  {
    id: 'work',
    label: 'Work',
    colorClass: 'bg-cyan-400',
    badge: 6,
  },
  {
    id: 'list-1',
    label: 'List 1',
    colorClass: 'bg-yellow-400',
    badge: 3,
  },
];

export const SIDEBAR_TAG_ITEMS: readonly SidebarTagItem[] = [
  { id: 'tag-1', label: 'Tag 1', active: true },
  { id: 'tag-2', label: 'Tag 2' },
];

export function getSidebarActionItems(isAuthenticated: boolean): readonly SidebarActionItem[] {
  return [
    {
      id: 'settings',
      label: 'Settings',
      icon: LucideSettings.icon,
      path: '/dashboard/settings',
    },
    ...(isAuthenticated
      ? [
          {
            id: 'profile',
            label: 'Profile',
            icon: LucideUserRound.icon,
            path: '/dashboard/profile',
          },
          {
            id: 'sign-out',
            label: 'Sign out',
            icon: LucideLogOut.icon,
          },
        ]
      : [
          {
            id: 'sign-in',
            label: 'Sign in',
            icon: LucideLogIn.icon,
          },
        ]),
  ];
}
