import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProfileProductivity } from './profile-productivity';

describe('ProfileProductivity', () => {
  let component: ProfileProductivity;
  let fixture: ComponentFixture<ProfileProductivity>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProfileProductivity],
    }).compileComponents();

    fixture = TestBed.createComponent(ProfileProductivity);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
