import { DOCUMENT } from '@angular/common';
import {
  DestroyRef,
  Directive,
  ElementRef,
  afterNextRender,
  booleanAttribute,
  inject,
  input,
} from '@angular/core';
import { getFocusable } from '@ngxsmk/cdk/focusable';

/**
 * Traps Tab/Shift+Tab focus cycling inside the host element while active.
 * With `ngxsmkFocusTrapAutoCapture`, moves focus into the trap on init and
 * restores the previously focused element on destroy.
 * Uses DOM-order candidates; avoid positive tabindex inside the trap. Test complex
 * content (such as radio groups, inert regions and shadow roots) in target browsers.
 */
@Directive({
  standalone: true,
  selector: '[ngxsmkFocusTrap]',
  host: {
    '(keydown)': 'onKeydown($event)',
  },
})
export class NgxsmkFocusTrap {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly document = inject(DOCUMENT);

  /** Set to `false` to disable the trap without removing the directive. */
  readonly ngxsmkFocusTrap = input(true, {
    transform: (v: unknown) => v === '' || v === true || v === 'true',
  });

  /** When enabled on first render, focus the first candidate and restore previous focus on destroy. */
  readonly ngxsmkFocusTrapAutoCapture = input(false, {
    transform: booleanAttribute,
  });

  constructor() {
    const previouslyFocused = this.document.activeElement as HTMLElement | null;
    let didAutoCapture = false;

    afterNextRender(() => {
      if (this.ngxsmkFocusTrapAutoCapture()) {
        const focusable = getFocusable(this.host.nativeElement);
        didAutoCapture = true;
        (focusable[0] ?? this.host.nativeElement).focus();
      }
    });

    inject(DestroyRef).onDestroy(() => {
      if (didAutoCapture) {
        previouslyFocused?.focus?.();
      }
    });
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (event.key !== 'Tab' || !this.ngxsmkFocusTrap()) {
      return;
    }
    const focusable = getFocusable(this.host.nativeElement);
    if (focusable.length === 0) {
      event.preventDefault();
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = this.document.activeElement;
    // Programmatic focus can sit beyond the first or last tab stop.
    const beforeFirst =
      active &&
      this.host.nativeElement.contains(active) &&
      (active.compareDocumentPosition(first) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0;
    const afterLast =
      active &&
      this.host.nativeElement.contains(active) &&
      (last.compareDocumentPosition(active) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0;

    if (event.shiftKey && (active === first || active === this.host.nativeElement || beforeFirst)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (active === last || afterLast)) {
      event.preventDefault();
      first.focus();
    }
  }
}
