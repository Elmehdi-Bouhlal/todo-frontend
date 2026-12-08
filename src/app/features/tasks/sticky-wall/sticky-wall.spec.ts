import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StickyWall } from './sticky-wall';

describe('StickyWall', () => {
  let component: StickyWall;
  let fixture: ComponentFixture<StickyWall>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StickyWall],
    }).compileComponents();

    fixture = TestBed.createComponent(StickyWall);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
