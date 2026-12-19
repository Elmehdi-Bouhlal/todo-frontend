import { DatePipe, formatDate } from '@angular/common';
import { Component, computed, input, model, output, signal } from '@angular/core';
import type { FormValueControl } from '@angular/forms/signals';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatDatepickerModule, type DateRange } from '@angular/material/datepicker';

export interface SelectedDateRange {
  start: Date;
  end: Date;
}

@Component({
  imports: [DatePipe, MatDatepickerModule],
  selector: 'app-date-picker',
  templateUrl: './date-picker.html',
  providers: [provideNativeDateAdapter()],
  host: { class: 'flex items-center font-[family-name:Inter,sans-serif]' },
})
export class DatePicker implements FormValueControl<string> {
  readonly mode = input<'range' | 'single'>('range');
  readonly value = model('');
  readonly disabled = input(false);
  readonly invalid = input(false);
  readonly touch = output<void>();
  readonly dateRangeChange = output<SelectedDateRange>();
  protected readonly selectedDate = computed(() => {
    const value = this.value();
    return value ? new Date(`${value}T00:00:00`) : null;
  });
  protected readonly selectedRange = signal<DateRange<Date> | null>(null);

  protected updateDate(date: Date | null): void {
    this.value.set(date ? formatDate(date, 'yyyy-MM-dd', 'en-US') : '');
  }

  protected updateRange(range: DateRange<Date> | null): void {
    this.selectedRange.set(range);

    if (range?.start && range.end) {
      this.dateRangeChange.emit({ start: range.start, end: range.end });
    }
  }
}
