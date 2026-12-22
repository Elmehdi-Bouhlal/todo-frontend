import { Routes } from '@angular/router';
import { AppShell } from './core/layout/app-shell/app-shell';
import { Home } from './features/home/home';
import { Dashboard } from './features/dashboard/dashboard';
import { DashboardShell } from './core/layout/dashboard-shell/dashboard-shell';
import { Upcoming } from './features/tasks/upcoming/upcoming';
import { Today } from './features/tasks/today/today';
import { Calendar } from './features/tasks/calendar/calendar';
import { StickyWall } from './features/tasks/sticky-wall/sticky-wall';
import { Profile } from './features/profile/profile';

export const routes: Routes = [
  {
    path: '',
    component: AppShell,
    children: [
      {
        path: '',
        component: Home,
        title: 'Home | TaskFlow',
      },
    ],
  },
  {
    path: 'dashboard',
    component: DashboardShell,
    children: [
      {
        path: '',
        component: Dashboard,
        title: 'Dashboard | TaskFlow',
      },
      {
        path: 'upcoming',
        component: Upcoming,
        title: 'Upcoming | TaskFlow',
      },
      {
        path: 'today',
        component: Today,
        title: 'Today | TaskFlow',
      },
      {
        path: 'calendar',
        component: Calendar,
        title: 'Calendar | TaskFlow',
      },
      {
        path: 'sticky-wall',
        component: StickyWall,
        title: 'Sticky Wall | TaskFlow',
      },
      {
        path: 'profile',
        component: Profile,
        title: 'Profile | TaskFlow',
      },
    ],
  },
];
