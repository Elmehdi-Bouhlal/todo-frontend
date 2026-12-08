import { Pipe, PipeTransform } from '@angular/core';

interface SearchableSidebarItem {
  label: string;
}

@Pipe({
  name: 'sidebarSearch',
  standalone: true,
})
export class SidebarSearchPipe implements PipeTransform {
  transform<T extends SearchableSidebarItem>(
    items: readonly T[],
    query: string,
  ): readonly T[] {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) return items;

    return items.filter((item) =>
      item.label.toLowerCase().includes(normalizedQuery),
    );
  }
}
