import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  LucideCalendar,
  LucideCircleCheckBig,
  LucideDynamicIcon,
  LucideFlame,
  LucideList,
  LucideTag,
} from '@lucide/angular';

@Component({
  imports: [LucideDynamicIcon],
  selector: 'app-profile-productivity',
  styleUrl: './profile-productivity.css',
  templateUrl: './profile-productivity.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProfileProductivity {
  protected readonly metrics = [
    {
      label: 'Tasks Completed',
      value: 134,
      icon: LucideCircleCheckBig.icon,
      iconClass: 'bg-cyan-100 text-cyan-600',
    },
    {
      label: 'Active Lists',
      value: 3,
      icon: LucideList.icon,
      iconClass: 'bg-violet-100 text-violet-600',
    },
    {
      label: 'Upcoming Tasks',
      value: 12,
      icon: LucideCalendar.icon,
      iconClass: 'bg-rose-100 text-rose-600',
    },
    {
      label: 'Tags',
      value: 2,
      icon: LucideTag.icon,
      iconClass: 'bg-amber-100 text-amber-600',
    },
    {
      label: 'Streak',
      value: '7 days',
      icon: LucideFlame.icon,
      iconClass: 'bg-rose-100 text-rose-600',
    },
  ] as const;
}
