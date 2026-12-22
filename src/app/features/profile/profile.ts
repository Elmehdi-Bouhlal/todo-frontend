import { Component } from '@angular/core';
import { ProfileActivity } from './profile-activity/profile-activity';
import { ProfileDetails } from './profile-details/profile-details';
import { ProfileHeader } from './profile-header/profile-header';
import { ProfilePreferences } from './profile-preferences/profile-preferences';
import { ProfileProductivity } from './profile-productivity/profile-productivity';

@Component({
  imports: [
    ProfileHeader,
    ProfileDetails,
    ProfilePreferences,
    ProfileProductivity,
    ProfileActivity,
  ],
  selector: 'app-profile',
  styleUrl: './profile.css',
  templateUrl: './profile.html',
})
export class Profile {}
