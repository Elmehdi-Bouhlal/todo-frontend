import { DatePipe } from '@angular/common';
import { Component, output, signal } from '@angular/core';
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
export class DatePicker {
  readonly dateRangeChange = output<SelectedDateRange>();
  protected readonly selectedRange = signal<DateRange<Date> | null>(null);

  protected updateRange(range: DateRange<Date> | null): void {
    this.selectedRange.set(range);

    if (range?.start && range.end) {
      this.dateRangeChange.emit({ start: range.start, end: range.end });
    }
  }
}
