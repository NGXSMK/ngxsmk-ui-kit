import {
  ChangeDetectionStrategy,
  Component,
  Directive,
  ElementRef,
  booleanAttribute,
  computed,
  forwardRef,
  inject,
  input,
  model,
  output,
} from '@angular/core';
import { NgxsmkClickOutside } from '@ngxsmk/cdk/click-outside';
import { NgxsmkFocusTrap } from '@ngxsmk/cdk/focus-trap';
import { createPresence } from '@ngxsmk/cdk/state-machine';
import { NgxsmkAnimate, NgxsmkMotionState, playExit } from '@ngxsmk/core/animation-core';

export type NgxsmkPopoverPlacement = 'top' | 'bottom' | 'left' | 'right';
export type NgxsmkPopoverAlign = 'start' | 'center' | 'end';

@Directive({
  standalone: true,
  selector: '[ngxsmkPopoverTrigger]',
  host: {
    '[attr.aria-expanded]': 'popover.open()',
    '(click)': 'popover.toggle(); $event.stopPropagation()',
    '(keydown.escape)': 'popover.close()',
  },
})
export class NgxsmkPopoverTrigger {
  protected readonly popover = inject(forwardRef(() => NgxsmkPopover));
}

/**
 * Click-triggered popover anchored to its trigger. Positioning is done entirely
 * in CSS from `data-placement`/`data-align` — there are **no** `getBoundingClientRect`
 * reads, scroll listeners, or portals — so it never thrashes layout and renders
 * identically under SSR. Outside-click and Escape close it; focus is trapped and
 * restored to the trigger.
 *
 * ```html
 * <ngxsmk-popover placement="bottom" align="start">
 *   <button ngxsmkPopoverTrigger>Open</button>
 *   <div>Popover body</div>
 * </ngxsmk-popover>
 * ```
 */
@Component({
  standalone: true,
  selector: 'ngxsmk-popover',
  imports: [NgxsmkClickOutside, NgxsmkFocusTrap, NgxsmkAnimate],
  template: `
    <!-- eslint-disable-next-line @angular-eslint/template/interactive-supports-focus -->
    <div
      class="ngxsmk-popover__trigger"
      [attr.aria-expanded]="open()"
      (click)="toggle()"
      (keydown.escape)="close()"
    >
      <ng-content select="[ngxsmkPopoverTrigger]" />
    </div>

    @if (open()) {
      <div
        class="ngxsmk-popover__panel"
        role="dialog"
        [attr.data-placement]="placement()"
        [attr.data-align]="align()"
        [style.--ngxsmk-popover-offset]="offset()"
        [ngxsmkAnimate]="motion()"
        ngxsmkFocusTrap
        [ngxsmkFocusTrapAutoCapture]="true"
        (ngxsmkClickOutside)="onOutside($event)"
        (keydown.escape)="close()"
      >
        <ng-content />
      </div>
    }
  `,
  host: {
    class: 'ngxsmk-popover',
    '[attr.data-open]': 'open() ? "" : null',
  },
  styles: `
    :host {
      display: inline-block;
      position: relative;
      font-family: var(--ngxsmk-font-sans, sans-serif);
    }
    .ngxsmk-popover__trigger {
      display: inline-flex;
      border-radius: var(--ngxsmk-radius-sm);
    }
    .ngxsmk-popover__trigger:focus-visible {
      outline: none;
      box-shadow: var(--ngxsmk-focus-ring);
    }

    .ngxsmk-popover__panel {
      position: absolute;
      z-index: var(--ngxsmk-z-popover, 1500);
      min-width: 12rem;
      max-width: min(20rem, calc(100vw - 2rem));
      padding: var(--ngxsmk-space-4, 1rem);
      border: 1px solid var(--ngxsmk-menu-border, var(--ngxsmk-color-outline));
      border-radius: var(--ngxsmk-menu-radius, var(--ngxsmk-radius-lg));
      background: var(--ngxsmk-menu-bg, var(--ngxsmk-color-surface));
      color: var(--ngxsmk-color-on-surface);
      box-shadow: var(--ngxsmk-menu-shadow, var(--ngxsmk-shadow-lg));
      font-size: var(--ngxsmk-text-body-sm-size, 0.875rem);
      line-height: var(--ngxsmk-text-body-sm-line, 1.4);
      --ngxsmk-popover-gap: calc(var(--ngxsmk-popover-offset, 8) * 1px);
    }

    /* Placement: which edge the panel hangs off. */
    .ngxsmk-popover__panel[data-placement='bottom'] {
      top: calc(100% + var(--ngxsmk-popover-gap));
    }
    .ngxsmk-popover__panel[data-placement='top'] {
      bottom: calc(100% + var(--ngxsmk-popover-gap));
    }
    .ngxsmk-popover__panel[data-placement='right'] {
      left: calc(100% + var(--ngxsmk-popover-gap));
      top: 0;
    }
    .ngxsmk-popover__panel[data-placement='left'] {
      right: calc(100% + var(--ngxsmk-popover-gap));
      top: 0;
    }

    /* Align along the cross axis. */
    .ngxsmk-popover__panel[data-placement='bottom'][data-align='start'],
    .ngxsmk-popover__panel[data-placement='top'][data-align='start'] {
      left: 0;
    }
    .ngxsmk-popover__panel[data-placement='bottom'][data-align='center'],
    .ngxsmk-popover__panel[data-placement='top'][data-align='center'] {
      left: 50%;
      transform: translateX(-50%);
    }
    .ngxsmk-popover__panel[data-placement='bottom'][data-align='end'],
    .ngxsmk-popover__panel[data-placement='top'][data-align='end'] {
      right: 0;
    }

    .ngxsmk-popover__panel[data-placement='left'][data-align='center'],
    .ngxsmk-popover__panel[data-placement='right'][data-align='center'] {
      top: 50%;
      transform: translateY(-50%);
    }
    .ngxsmk-popover__panel[data-placement='left'][data-align='end'],
    .ngxsmk-popover__panel[data-placement='right'][data-align='end'] {
      top: auto;
      bottom: 0;
    }
    :host([aria-disabled='true']),
    :is(button, input, select, textarea):disabled {
      opacity: var(--ngxsmk-opacity-disabled, 0.5);
      cursor: not-allowed;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NgxsmkPopover {
  readonly open = model(false);
  readonly placement = input<NgxsmkPopoverPlacement>('bottom');
  readonly align = input<NgxsmkPopoverAlign>('center');
  readonly offset = input(8);
  readonly disabled = input(false, { transform: booleanAttribute });
  /** Close when a pointer press lands outside the panel and trigger. */
  readonly closeOnOutsideClick = input(true, { transform: booleanAttribute });
  readonly opened = output<void>();
  readonly closed = output<void>();

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly presence = createPresence();
  private readonly closing = this.presence.isClosing;

  /** Slide direction follows the placement; opacity-only keeps centering intact. */
  protected readonly motion = computed<NgxsmkMotionState>(() => {
    const delta = 6;
    const from: Record<NgxsmkPopoverPlacement, Record<string, number>> = {
      bottom: { y: -delta },
      top: { y: delta },
      left: { x: delta },
      right: { x: -delta },
    };
    const shift = from[this.placement()];
    return {
      initial: { opacity: 0, ...shift },
      animate: { opacity: 1, x: 0, y: 0 },
      exit: { opacity: 0, ...shift },
      transition: { duration: 0.15, easing: 'ease-out' },
    };
  });

  toggle(): void {
    if (this.disabled()) return;
    if (this.open()) {
      this.close();
    } else {
      this.show();
    }
  }

  show(): void {
    if (this.disabled()) return;
    if (this.open() && !this.presence.isClosing()) return;
    this.presence.open();
    this.open.set(true);
    this.opened.emit();
  }

  async close(): Promise<void> {
    if (!this.open() || this.presence.isClosing()) return;
    const panel = this.host.nativeElement.querySelector<HTMLElement>('.ngxsmk-popover__panel');
    if (!panel) {
      this.presence.forceClose();
      this.open.set(false);
      this.closed.emit();
      return;
    }
    const settled = await this.presence.close(() => playExit(panel, this.motion()));
    if (!settled) return;
    this.open.set(false);
    this.closed.emit();
  }

  protected onOutside(event: Event): void {
    if (!this.closeOnOutsideClick()) return;
    // Ignore presses on the trigger — the trigger's own click handles toggle.
    const trigger = this.host.nativeElement.querySelector('.ngxsmk-popover__trigger');
    if (trigger?.contains(event.target as Node)) return;
    this.close();
  }
}
