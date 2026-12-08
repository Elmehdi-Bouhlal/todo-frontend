export type StickyNoteTheme =
  | 'yellow'
  | 'blue'
  | 'green'
  | 'pink'
  | 'purple'
  | 'orange';

export type StickyWallView = 'grid' | 'list';

export interface StickyNote {
  id: string;
  title: string;
  content: string;
  theme: StickyNoteTheme;
}
