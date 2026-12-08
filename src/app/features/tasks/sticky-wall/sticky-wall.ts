import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import {
  LucideLayoutGrid,
  LucideList,
  LucideSearch,
} from '@lucide/angular';
import { SlideOver } from '../../../shared/ui/slide-over/slide-over';
import { STICKY_NOTES } from './sticky-wall.config';
import type { StickyNote, StickyWallView } from './sticky-wall.model';
import { StickyNoteSearchPipe } from './sticky-note-search.pipe';
import { StickyNotePin } from './sticky-note-pin/sticky-note-pin';

@Component({
  imports: [
    LucideLayoutGrid,
    LucideList,
    LucideSearch,
    StickyNoteSearchPipe,
    StickyNotePin,
    SlideOver,
  ],
  selector: 'app-sticky-wall',
  styleUrl: './sticky-wall.css',
  templateUrl: './sticky-wall.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StickyWall {
  protected readonly notes = STICKY_NOTES;
  protected readonly searchQuery = signal('');
  protected readonly selectedView = signal<StickyWallView>('grid');
  protected readonly selectedNote = signal<StickyNote | null>(null);

  protected updateSearch(event: Event): void {
    this.searchQuery.set((event.target as HTMLInputElement).value);
  }

  protected selectView(view: StickyWallView): void {
    this.selectedView.set(view);
  }

  protected openNote(note: StickyNote): void {
    this.selectedNote.set(note);
  }

  protected closeNote(): void {
    this.selectedNote.set(null);
  }
}
