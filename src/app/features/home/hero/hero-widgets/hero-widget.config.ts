import type { HeroWidget } from './hero-widget.model';

export const HERO_WIDGET_AUTOPLAY_MS = 2000;

export const HERO_WIDGETS: readonly HeroWidget[] = [
  {
    id: 'alternative-energy',
    title: 'Alternative Energy',
    description: 'Discover cleaner ways to power thriving communities.',
    kind: 'energy',
  },
  {
    id: 'community',
    title: 'Growing Community',
    description: 'Our 300+ satisfied clients worldwide.',
    kind: 'community',
  },
  {
    id: 'smart-mobility',
    title: 'Smarter Mobility',
    description: 'Make everyday journeys simpler and better connected.',
    kind: 'mobility',
  },
  {
    id: 'green-spaces',
    title: 'Greener Spaces',
    description: 'Create welcoming places where communities can thrive.',
    kind: 'green-spaces',
  },
  {
    id: 'connected-services',
    title: 'Connected Services',
    description: 'Bring essential local services together in one place.',
    kind: 'services',
  },
];
