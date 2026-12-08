import {
  ChangeDetectionStrategy,
  Component,
  HostListener,
  afterNextRender,
  signal,
} from '@angular/core';

import { RouterLink, RouterLinkActive } from '@angular/router';
import {
  LucideChevronDown,
  LucideMenu,
  LucideX,
} from '@lucide/angular';
import { NAV_ITEMS } from './navbar.config';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [
    RouterLink,
    RouterLinkActive,
    LucideChevronDown,
    LucideMenu,
    LucideX,
  ],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Navbar {
  protected readonly navItems = NAV_ITEMS;
  protected readonly mobileOpen = signal(false);
  protected readonly scrolled = signal(false);

  constructor() {
    afterNextRender(() => this.updateScrollState());
  }

  @HostListener('window:scroll')
  protected updateScrollState(): void {
    this.scrolled.set(window.scrollY > 12);
  }

  protected toggleMobile(): void {
    this.mobileOpen.update((open) => !open);
  }

  protected closeMobile(): void {
    this.mobileOpen.set(false);
  }
}
