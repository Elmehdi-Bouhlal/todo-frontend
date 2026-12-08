import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HeroWidgets } from './hero-widgets/hero-widgets';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [RouterLink, HeroWidgets],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Hero {}
