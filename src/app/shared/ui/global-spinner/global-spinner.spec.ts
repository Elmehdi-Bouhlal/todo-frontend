import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GlobalLoadingService } from './global-loading.service';
import { GlobalSpinner } from './global-spinner';

describe('GlobalSpinner', () => {
  let component: GlobalSpinner;
  let fixture: ComponentFixture<GlobalSpinner>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GlobalSpinner],
    }).compileComponents();

    fixture = TestBed.createComponent(GlobalSpinner);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('shows progress until all tracked operations settle', async () => {
    const loading = TestBed.inject(GlobalLoadingService);
    const host: HTMLElement = fixture.nativeElement;
    expect(host.querySelector('mat-progress-bar')).toBeNull();

    let finish!: (value: string) => void;
    const pending = loading.track(() => new Promise<string>((resolve) => (finish = resolve)));
    await fixture.whenStable();
    expect(host.querySelector('mat-progress-bar')).not.toBeNull();

    const error = new Error('Operation failed');
    await expect(loading.track(() => Promise.reject(error))).rejects.toBe(error);
    await fixture.whenStable();
    expect(host.querySelector('mat-progress-bar')).not.toBeNull();

    finish('done');
    await expect(pending).resolves.toBe('done');
    await fixture.whenStable();
    expect(host.querySelector('mat-progress-bar')).toBeNull();
  });
});
