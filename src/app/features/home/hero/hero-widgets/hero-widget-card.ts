import {
  ChangeDetectionStrategy,
  Component,
  input,
} from '@angular/core';
import { NgClass } from '@angular/common';
import {
  LucideBusFront,
  LucideNetwork,
  LucideSolarPanel,
  LucideTreePine,
} from '@lucide/angular';
import type { HeroWidget } from './hero-widget.model';

@Component({
  selector: 'app-hero-widget-card',
  standalone: true,
  imports: [
    NgClass,
    LucideBusFront,
    LucideNetwork,
    LucideSolarPanel,
    LucideTreePine,
  ],
  templateUrl: './hero-widget-card.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroWidgetCard {
  readonly widget = input.required<HeroWidget>();
  readonly compact = input(false);
}
