import { Component } from '@angular/core';
import {
  LucideBell,
  LucideChevronDown,
  LucideChevronRight,
  LucideClock,
  LucideDynamicIcon,
  LucideMoon,
} from '@lucide/angular';

@Component({
  imports: [LucideDynamicIcon],
  selector: 'app-profile-preferences',
  styleUrl: './profile-preferences.css',
  templateUrl: './profile-preferences.html',
})
export class ProfilePreferences {
  protected readonly preferences = [
    {
      label: 'Notifications',
      description: 'Get updates about tasks, reminders, and mentions',
      icon: LucideBell.icon,
      control: 'notifications',
    },
    {
      label: 'Theme',
      description: 'Choose how TaskFlow looks for you',
      icon: LucideMoon.icon,
      control: 'theme',
    },
    {
      label: 'Work Hours',
      description: 'Set your typical working hours',
      icon: LucideClock.icon,
      control: 'work-hours',
    },
  ] as const;

  protected readonly chevronDownIcon = LucideChevronDown.icon;
  protected readonly chevronRightIcon = LucideChevronRight.icon;
}
