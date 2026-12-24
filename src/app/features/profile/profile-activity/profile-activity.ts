import { ChangeDetectionStrategy, Component } from '@angular/core';
import { LucideChevronRight, LucideSquare } from '@lucide/angular';

@Component({
  imports: [LucideChevronRight, LucideSquare],
  selector: 'app-profile-activity',
  styleUrl: './profile-activity.css',
  templateUrl: './profile-activity.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProfileActivity {
  protected readonly activities = [
    {
      id: 1,
      action: 'Completed',
      title: 'Review design feedback',
      list: 'Work',
      listColorClass: 'bg-cyan-400',
      timestamp: 'Today, 4:21 PM',
      time: '16:21',
    },
    {
      id: 2,
      action: 'Created',
      title: 'Marketing plan',
      list: 'List 1',
      listColorClass: 'bg-yellow-400',
      timestamp: 'Today, 1:08 PM',
      time: '13:08',
    },
    {
      id: 3,
      action: 'Updated',
      title: 'Finalize project proposal',
      list: 'Personal',
      listColorClass: 'bg-rose-400',
      timestamp: 'Yesterday, 6:37 PM',
      time: '18:37',
    },
    {
      id: 4,
      action: 'Completed',
      title: 'Buy office supplies',
      list: 'List 1',
      listColorClass: 'bg-yellow-400',
      timestamp: 'Yesterday, 3:14 PM',
      time: '15:14',
    },
  ] as const;
}
