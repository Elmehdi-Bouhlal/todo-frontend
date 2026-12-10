import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { MatCalendarHarness } from '@angular/material/datepicker/testing';
import { DatePicker, type SelectedDateRange } from './date-picker';

describe('DatePicker', () => {
  let component: DatePicker;
  let fixture: ComponentFixture<DatePicker>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DatePicker],
    }).compileComponents();

    fixture = TestBed.createComponent(DatePicker);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('displays and emits the range after both dates are selected', async () => {
    const host: HTMLElement = fixture.nativeElement;
    const trigger = host.querySelector<HTMLButtonElement>('button[aria-haspopup="dialog"]')!;
    const range = host.querySelector('[role="status"]')!;
    const loader = TestbedHarnessEnvironment.documentRootLoader(fixture);
    const selections: SelectedDateRange[] = [];
    component.dateRangeChange.subscribe((selection) => selections.push(selection));

    expect(range.textContent.trim()).toBe('');
    trigger.click();

    const calendar = await loader.getHarness(MatCalendarHarness);
    await calendar.selectCell({ text: '1' });
    expect(range.textContent.trim()).toBe('');
    expect(selections).toHaveLength(0);

    await calendar.selectCell({ text: '2' });
    expect(range.textContent).toMatch(/\b1, \d{4}\s+–\s+\w+ 2, \d{4}/);
    expect(selections.map(({ start, end }) => [start.getDate(), end.getDate()])).toEqual([[1, 2]]);
  });
});
