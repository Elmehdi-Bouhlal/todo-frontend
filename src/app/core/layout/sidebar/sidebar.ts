import { JsonPipe, NgClass } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import {
  LucideDynamicIcon,
  LucidePanelLeftClose,
  LucidePanelLeftOpen,
  LucidePlus,
  LucideSearch,
  LucideTags,
} from '@lucide/angular';
import { AuthSessionService } from '../../auth/auth-session.service';
import { AuthButtonSkeleton } from './auth-button-skeleton/auth-button-skeleton';
import {
  getSidebarActionItems,
  SIDEBAR_LIST_ITEMS,
  SIDEBAR_TAG_ITEMS,
  SIDEBAR_TASK_ITEMS,
} from './sidebar.config';
import { SidebarSearchPipe } from './sidebar-search.pipe';
import { AuthDialogState } from '../../../features/auth/auth-dialog/auth-dialog.state';
import { LogoutDialog } from '../../../features/auth/logout-dialog/logout-dialog';

@Component({
  imports: [
    NgClass,
    RouterLink,
    RouterLinkActive,
    LucideDynamicIcon,
    LucidePanelLeftClose,
    LucidePanelLeftOpen,
    LucidePlus,
    LucideSearch,
    LucideTags,
    SidebarSearchPipe,
    AuthButtonSkeleton,
    LogoutDialog
  ],
  selector: 'app-sidebar',
  styleUrl: './sidebar.css',
  templateUrl: './sidebar.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.sidebar-is-collapsed]': 'collapsed()',
    '[class.sidebar-is-expanded]': '!collapsed()',
  },
})
export class Sidebar {
  protected readonly authSession = inject(AuthSessionService);
  protected readonly authDialogService = inject(AuthDialogState)
  protected readonly taskItems = SIDEBAR_TASK_ITEMS;
  protected readonly listItems = SIDEBAR_LIST_ITEMS;
  protected readonly tagItems = SIDEBAR_TAG_ITEMS;
  protected readonly activeListId = signal<string | null>(null);
  protected readonly collapsed = signal(false);
  protected readonly searchQuery = signal('');
  protected readonly logoutDialogOpen = signal(false);
  protected readonly actionItems = computed(() =>
    getSidebarActionItems(this.authSession.isAuthenticated()),
  );

  protected handleAction(id: string): void {
    switch (id) {
      case 'sign-in':
        this.authDialogService.show('login');
        break;
  
      case 'sign-out':
        this.logoutDialogOpen.set(true)
        break;
    }
  }

  protected toggleCollapsed(): void {
    this.collapsed.update((collapsed) => !collapsed);
  }

  protected updateSearch(event: Event): void {
    this.searchQuery.set((event.target as HTMLInputElement).value);
  }

  protected selectList(id: string): void {
    this.activeListId.set(id);
  }
}
