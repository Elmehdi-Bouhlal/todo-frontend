import type { NavItem } from './navbar.model';

export const NAV_ITEMS: readonly NavItem[] = [
  {
    label: 'Solutions',
    children: [
      { label: 'Overview', path: '/solutions' },
      { label: 'Task Management', path: '/solutions/tasks' },
    ],
  },
  {
    label: 'Working with Kaizen',
    path: '/working-with-kaizen',
  },
  {
    label: 'Our Cities',
    path: '/our-cities',
  },
  {
    label: 'Resources',
    children: [
      { label: 'Guides', path: '/resources/guides' },
      { label: 'FAQ', path: '/resources/faq' },
    ],
  },
  {
    label: 'Company',
    children: [
      { label: 'About Us', path: '/company/about' },
      { label: 'Contact', path: '/company/contact' },
    ],
  },
];
