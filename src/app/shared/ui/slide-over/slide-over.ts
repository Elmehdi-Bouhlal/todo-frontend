import { DOCUMENT } from '@angular/common';
import { CdkTrapFocus, FocusMonitor } from '@angular/cdk/a11y';
import { Overlay, type OverlayRef } from '@angular/cdk/overlay';
import { TemplatePortal } from '@angular/cdk/portal';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  TemplateRef,
  ViewContainerRef,
  computed,
  effect,
  inject,
  input,
  output,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { LucideX } from '@lucide/angular';
import { filter } from 'rxjs';

const SLIDE_OVER_ANIMATION_MS = 240;

@Component({
  selector: 'app-slide-over',
  imports: [CdkTrapFocus, LucideX],
  templateUrl: './slide-over.html',
  styleUrl: './slide-over.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SlideOver {
  private readonly overlay = inject(Overlay);
  private readonly viewContainerRef = inject(ViewContainerRef);
  private readonly focusMonitor = inject(FocusMonitor);
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly panelTemplate = viewChild<TemplateRef<unknown>>('panelTemplate');

  readonly open = input(false);
  readonly title = input('');
  readonly ariaLabel = input('');
  readonly closed = output<void>();

  protected readonly accessibleLabel = computed(
    () => this.ariaLabel() || this.title() || 'Slide-over panel',
  );

  private overlayRef: OverlayRef | null = null;
  private closeTimer: ReturnType<typeof setTimeout> | null = null;
  private previouslyFocusedElement: HTMLElement | null = null;
  private closeRequested = false;

  constructor() {
    effect(() => {
      const template = this.panelTemplate();
      const isOpen = this.open();

      if (!template) return;

      if (isOpen) {
        this.show(template);
      } else {
        this.hide();
      }
    });

    this.destroyRef.onDestroy(() => {
      this.clearCloseTimer();
      this.restoreFocus();
      this.overlayRef?.dispose();
    });
  }

  protected requestClose(): void {
    if (this.closeRequested || !this.open()) return;

    this.closeRequested = true;
    this.closed.emit();
  }

  private show(template: TemplateRef<unknown>): void {
    const overlayRef = this.getOverlayRef();

    this.clearCloseTimer();
    this.closeRequested = false;
    overlayRef.removePanelClass('slide-over-closing');
    overlayRef.backdropElement?.classList.remove('slide-over-backdrop-closing');

    if (overlayRef.hasAttached()) return;

    this.captureFocusedElement();
    overlayRef.attach(new TemplatePortal(template, this.viewContainerRef));
  }

  private hide(): void {
    const overlayRef = this.overlayRef;

    if (!overlayRef?.hasAttached() || this.closeTimer) return;

    overlayRef.addPanelClass('slide-over-closing');
    overlayRef.backdropElement?.classList.add('slide-over-backdrop-closing');

    this.closeTimer = setTimeout(() => {
      overlayRef.detach();
      overlayRef.removePanelClass('slide-over-closing');
      this.closeTimer = null;
      this.restoreFocus();
    }, SLIDE_OVER_ANIMATION_MS);
  }

  private getOverlayRef(): OverlayRef {
    if (this.overlayRef) return this.overlayRef;

    const overlayRef = this.overlay.create({
      hasBackdrop: true,
      backdropClass: 'slide-over-backdrop',
      panelClass: 'slide-over-pane',
      positionStrategy: this.overlay.position().global().top('0').right('0'),
      scrollStrategy: this.overlay.scrollStrategies.block(),
      disposeOnNavigation: true,
    });

    overlayRef
      .backdropClick()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.requestClose());

    overlayRef
      .keydownEvents()
      .pipe(
        filter((event) => event.key === 'Escape'),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((event) => {
        event.preventDefault();
        this.requestClose();
      });

    this.overlayRef = overlayRef;
    return overlayRef;
  }

  private captureFocusedElement(): void {
    const activeElement = this.document.activeElement;
    const htmlElement = this.document.defaultView?.HTMLElement;

    this.previouslyFocusedElement =
      htmlElement && activeElement instanceof htmlElement ? activeElement : null;
  }

  private restoreFocus(): void {
    if (this.previouslyFocusedElement?.isConnected) {
      this.focusMonitor.focusVia(this.previouslyFocusedElement, 'program');
    }

    this.previouslyFocusedElement = null;
  }

  private clearCloseTimer(): void {
    if (!this.closeTimer) return;

    clearTimeout(this.closeTimer);
    this.closeTimer = null;
  }
}
