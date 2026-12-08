import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AuthSessionService } from '../../auth/auth-session.service';
import type { AuthStatus } from '../../auth/auth-session.model';
import { Sidebar } from './sidebar';

describe('Sidebar', () => {
  let component: Sidebar;
  let fixture: ComponentFixture<Sidebar>;
  const authStatus = signal<AuthStatus>('checking');

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Sidebar],
      providers: [
        provideRouter([]),
        {
          provide: AuthSessionService,
          useValue: { status: authStatus },
        },
      ],
    }).compileComponents();

    authStatus.set('checking');
    fixture = TestBed.createComponent(Sidebar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('replaces the sign-out action with its skeleton while the session is checking', () => {
    expect(fixture.nativeElement.querySelector('app-auth-button-skeleton')).toBeTruthy();
    expect(fixture.nativeElement.textContent).not.toContain('Sign out');

    authStatus.set('authenticated');
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('app-auth-button-skeleton')).toBeNull();
    expect(fixture.nativeElement.textContent).toContain('Sign out');
  });
});
