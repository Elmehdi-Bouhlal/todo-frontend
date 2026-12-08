import type { LucideIconData } from '@lucide/angular';

export interface FooterLink {
  label: string;
  path: string;
}

export interface FooterLinkGroup {
  title: string;
  links: readonly FooterLink[];
}

export interface FooterHelpfulLink extends FooterLink {
  ariaLabel: string;
  icon: LucideIconData;
}
