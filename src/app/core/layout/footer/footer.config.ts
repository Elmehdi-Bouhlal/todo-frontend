import { LucideBookOpen, LucideCircleQuestionMark, LucideMail } from '@lucide/angular';
import type { FooterHelpfulLink, FooterLink, FooterLinkGroup } from './footer.model';

export const FOOTER_LINK_GROUPS: readonly FooterLinkGroup[] = [
  {
    title: 'Solutions',
    links: [
      { label: 'Overview', path: '/solutions' },
      { label: 'Task Management', path: '/solutions/tasks' },
      { label: 'Our Cities', path: '/our-cities' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Guides', path: '/resources/guides' },
      { label: 'FAQ', path: '/resources/faq' },
      {
        label: 'Working with Kaizen',
        path: '/working-with-kaizen',
      },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About us', path: '/company/about' },
      { label: 'Contact', path: '/company/contact' },
      { label: 'Get started', path: '/get-started' },
    ],
  },
];

export const FOOTER_HELPFUL_LINKS: readonly FooterHelpfulLink[] = [
  {
    label: 'Contact',
    path: '/company/contact',
    ariaLabel: 'Contact Kaizen',
    icon: LucideMail.icon,
  },
  {
    label: 'Guides',
    path: '/resources/guides',
    ariaLabel: 'Read our guides',
    icon: LucideBookOpen.icon,
  },
  {
    label: 'FAQ',
    path: '/resources/faq',
    ariaLabel: 'Frequently asked questions',
    icon: LucideCircleQuestionMark.icon,
  },
];

export const FOOTER_LEGAL_LINKS: readonly FooterLink[] = [
  { label: 'Privacy policy', path: '/privacy' },
  { label: 'Terms & conditions', path: '/terms' },
  { label: 'Cookies', path: '/cookies' },
];
