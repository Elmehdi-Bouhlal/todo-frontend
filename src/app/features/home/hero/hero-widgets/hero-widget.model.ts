export type HeroWidgetKind =
  | 'energy'
  | 'community'
  | 'mobility'
  | 'green-spaces'
  | 'services';

export interface HeroWidget {
  id: string;
  title: string;
  description: string;
  kind: HeroWidgetKind;
}
