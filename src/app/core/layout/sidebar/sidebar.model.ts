import type { LucideIconData } from '@lucide/angular';

export interface SidebarTaskItem {
  id: string;
  label: string;
  path: string;
  icon: LucideIconData;
  badge?: number;
}

export interface SidebarListItem {
  id: string;
  label: string;
  colorClass: string;
  badge?: number;
}

export interface SidebarTagItem {
  id: string;
  label: string;
  active?: boolean;
}

export interface SidebarActionItem {
  id: string;
  label: string;
  icon: LucideIconData;
  path?: string;
}
