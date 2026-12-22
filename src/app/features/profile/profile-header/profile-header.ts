import { Component } from '@angular/core';
import { LucidePencil, LucideShare2, LucideZap } from '@lucide/angular';

@Component({
  imports: [LucidePencil, LucideShare2, LucideZap],
  selector: 'app-profile-header',
  styleUrl: './profile-header.css',
  templateUrl: './profile-header.html',
})
export class ProfileHeader {
  protected readonly profile = {
    name: 'El Mehdi',
    email: 'mehdi@example.com',
    tagline: 'Productive task planner',
    avatar: '/images/avatar/avatar-05.webp',
  } as const;
}
