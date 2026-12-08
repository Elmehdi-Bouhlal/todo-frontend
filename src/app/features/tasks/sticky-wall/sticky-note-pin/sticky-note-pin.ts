import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { StickyNoteTheme } from '../sticky-wall.model';

@Component({
  selector: 'app-sticky-note-pin',
  templateUrl: './sticky-note-pin.html',
  styleUrl: './sticky-note-pin.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[attr.data-theme]': 'theme()',
  },
})
export class StickyNotePin {
  readonly theme = input.required<StickyNoteTheme>();
}
