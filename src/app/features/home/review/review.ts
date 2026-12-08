import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  HostListener,
  afterNextRender,
  computed,
  inject,
  signal,
} from '@angular/core';
import { REVIEW_SLIDES } from './review.config';
import type { ReviewSlide } from './review.model';

@Component({
  selector: 'app-review',
  standalone: true,
  templateUrl: './review.html',
  styleUrl: './review.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Review {
  protected readonly slides = REVIEW_SLIDES;
  protected readonly dashboardOffset = signal(-300);
  protected readonly slideReveals = signal<readonly number[]>([1, 0, 0]);
  protected readonly activeSlideIndex = signal(0);
  protected readonly activeSlide = computed(
    () => this.slides[this.activeSlideIndex()],
  );
  protected readonly annotationsVisible = signal(false);

  private readonly hostElement = inject<ElementRef<HTMLElement>>(ElementRef);
  private framePending = false;

  constructor() {
    afterNextRender(() => this.updatePreviewState());
  }

  @HostListener('window:scroll')
  @HostListener('window:resize')
  protected scheduleDashboardUpdate(): void {
    if (this.framePending) return;

    this.framePending = true;
    requestAnimationFrame(() => {
      this.updatePreviewState();
      this.framePending = false;
    });
  }

  protected getSlideTransform(
    slide: ReviewSlide,
    index: number,
  ): string {
    const reveal = this.slideReveals()[index];
    const translateY = (1 - reveal) * 48;
    const rotation = slide.rotation * reveal;
    const scale = 1 - (1 - slide.scale) * reveal;

    return `translate3d(0, ${translateY}px, 0) rotate(${rotation}deg) scale(${scale})`;
  }

  private updatePreviewState(): void {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    const initialOffset =
      reducedMotion
        ? 0
        : window.innerWidth < 640
        ? 24
        : Math.min(300, window.innerHeight * 0.36);
    const settleDistance = Math.max(
      360,
      Math.min(520, window.innerHeight * 0.55),
    );
    const progress = reducedMotion
      ? 1
      : Math.min(window.scrollY / settleDistance, 1);
    const section = this.hostElement.nativeElement.querySelector<HTMLElement>(
      '[data-review-section]',
    );

    if (section) {
      const sectionTop =
        section.getBoundingClientRect().top + window.scrollY;
      const sectionScroll = Math.max(0, window.scrollY - sectionTop);
      const slideDistance = Math.max(560, window.innerHeight * 0.9);
      const secondReveal = Math.min(sectionScroll / slideDistance, 1);
      const thirdReveal = Math.min(
        Math.max((sectionScroll - slideDistance) / slideDistance, 0),
        1,
      );
      const slideIndex = thirdReveal >= 0.55 ? 2 : secondReveal >= 0.55 ? 1 : 0;

      this.slideReveals.set([1, secondReveal, thirdReveal]);
      this.activeSlideIndex.set(slideIndex);
    }

    this.dashboardOffset.set(
      Math.round(-initialOffset * (1 - progress)),
    );
    this.annotationsVisible.set(
      progress >= 0.82,
    );
  }
}
