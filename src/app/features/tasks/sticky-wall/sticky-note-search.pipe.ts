import { Pipe, PipeTransform } from '@angular/core';
import type { StickyNote } from './sticky-wall.model';

@Pipe({
  name: 'stickyNoteSearch',
  standalone: true,
})
export class StickyNoteSearchPipe implements PipeTransform {
  transform(
    notes: readonly StickyNote[],
    searchQuery: string,
  ): readonly StickyNote[] {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    if (!normalizedQuery) return notes;

    return notes.filter(
      (note) =>
        note.title.toLowerCase().includes(normalizedQuery) ||
        note.content.toLowerCase().includes(normalizedQuery),
    );
  }
}
