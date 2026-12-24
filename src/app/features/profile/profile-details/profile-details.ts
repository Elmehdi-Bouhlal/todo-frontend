import { Component } from '@angular/core';
import {
  LucideDynamicIcon,
  LucideGlobe,
  LucideInfo,
  LucideMail,
  LucideMapPin,
  LucidePhone,
  LucideUser,
} from '@lucide/angular';

@Component({
  imports: [LucideDynamicIcon],
  selector: 'app-profile-details',
  styleUrl: './profile-details.css',
  templateUrl: './profile-details.html',
})
export class ProfileDetails {
  protected readonly details = [
    { label: 'Full Name', value: 'El Mehdi', icon: LucideUser.icon },
    { label: 'Email', value: 'mehdi@example.com', icon: LucideMail.icon },
    { label: 'Phone', value: '+1 (555) 123-4567', icon: LucidePhone.icon },
    { label: 'Location', value: 'San Francisco, CA', icon: LucideMapPin.icon },
    { label: 'Time Zone', value: '(GMT-08:00) Pacific Time (PT)', icon: LucideGlobe.icon },
    {
      label: 'Bio',
      value:
        'Product designer and task enthusiast. I use TaskFlow to plan my work, stay focused, and get more done.',
      icon: LucideInfo.icon,
    },
  ] as const;
}
