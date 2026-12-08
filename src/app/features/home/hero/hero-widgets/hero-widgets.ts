import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  HostListener,
  afterNextRender,
  computed,
  inject,
  signal,
} from '@angular/core';
import {
  HERO_WIDGET_AUTOPLAY_MS,
  HERO_WIDGETS,
} from './hero-widget.config';
import { HeroWidgetCard } from './hero-widget-card';

@Component({
  selector: 'app-hero-widgets',
  standalone: true,
  imports: [HeroWidgetCard],
  templateUrl: './hero-widgets.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroWidgets {
  protected readonly widgets = HERO_WIDGETS;
  protected readonly activeIndex = signal(0);
  protected readonly activeWidget = computed(
    () => this.widgets[this.activeIndex()],
  );
  protected readonly previewWidget = computed(
    () => this.widgets[(this.activeIndex() + 1) % this.widgets.length],
  );

  private readonly destroyRef = inject(DestroyRef);
  private autoplayId: ReturnType<typeof setInterval> | null = null;
  private pointerPaused = false;
  private focusPaused = false;

  constructor() {
    afterNextRender(() => this.syncAutoplay());
    this.destroyRef.onDestroy(() => this.stopAutoplay());
  }

  protected selectWidget(index: number): void {
    this.activeIndex.set(index);
    this.restartAutoplay();
  }

  protected setPointerPaused(paused: boolean): void {
    this.pointerPaused = paused;
    this.syncAutoplay();
  }

  protected setFocusPaused(paused: boolean): void {
    this.focusPaused = paused;
    this.syncAutoplay();
  }

  @HostListener('document:visibilitychange')
  protected handleVisibilityChange(): void {
    this.syncAutoplay();
  }

  private syncAutoplay(): void {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (
      document.hidden ||
      reducedMotion ||
      this.pointerPaused ||
      this.focusPaused
    ) {
      this.stopAutoplay();
      return;
    }

    if (this.autoplayId === null) {
      this.autoplayId = setInterval(
        () => this.showNextWidget(),
        HERO_WIDGET_AUTOPLAY_MS,
      );
    }
  }

  private restartAutoplay(): void {
    this.stopAutoplay();
    this.syncAutoplay();
  }

  private stopAutoplay(): void {
    if (this.autoplayId === null) return;

    clearInterval(this.autoplayId);
    this.autoplayId = null;
  }

  private showNextWidget(): void {
    this.activeIndex.update(
      (index) => (index + 1) % this.widgets.length,
    );
  }
}
