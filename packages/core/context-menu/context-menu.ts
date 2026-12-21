import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  HostListener,
  inject,
  input,
  signal,
} from '@angular/core';
import { createPresence } from '@ngxsmk/cdk/state-machine';
import { NgxsmkAnimate, NgxsmkMotionState, playExit } from '@ngxsmk/core/animation-core';

export interface NgxsmkContextMenuItem {
  label: string;
  action: () => void;
  divider?: boolean;
  disabled?: boolean;
}

@Component({
  standalone: true,
  selector: 'ngxsmk-context-menu',
  template: `
    @if (visible()) {
      <!-- eslint-disable-next-line @angular-eslint/template/click-events-have-key-events, @angular-eslint/template/interactive-supports-focus -->
      <div
        class="ngxsmk-context-menu__list"
        [ngxsmkAnimate]="CONTEXT_MENU_MOTION"
        [style.left.px]="x()"
        [style.top.px]="y()"
        (click)="onClick($event)"
      >
        @for (item of items(); track item.label) {
          @if (item.divider) {
            <div class="ngxsmk-context-menu__divider"></div>
          }
          <button
            type="button"
            class="ngxsmk-context-menu__item"
            [disabled]="item.disabled"
            data-action
          >
            {{ item.label }}
          </button>
        }
      </div>
    }
  `,
  host: {
    class: 'ngxsmk-context-menu',
    '[style.display]': '"contents"',
  },
  imports: [NgxsmkAnimate],
  styles: [
    `
      .ngxsmk-context-menu__list {
        position: fixed;
        z-index: var(--ngxsmk-z-popover, 1500);
        min-width: 10rem;
        max-width: calc(100vw - 1.5rem);
        max-height: calc(100dvh - 2rem);
        overflow-y: auto;
        padding: var(--ngxsmk-space-1);
        border: 1px solid var(--ngxsmk-menu-border, var(--ngxsmk-color-outline));
        border-radius: var(--ngxsmk-menu-radius, var(--ngxsmk-radius-md));
        background: var(--ngxsmk-menu-bg, var(--ngxsmk-color-surface));
        color: var(--ngxsmk-color-on-surface);
        box-shadow: var(--ngxsmk-menu-shadow, var(--ngxsmk-shadow-lg));
        font-family: var(--ngxsmk-font-sans);
      }

      .ngxsmk-context-menu__item {
        display: block;
        width: 100%;
        padding: var(--ngxsmk-space-1-5) var(--ngxsmk-space-3);
        border: none;
        border-radius: var(--ngxsmk-menu-item-radius, var(--ngxsmk-radius-sm));
        background: transparent;
        color: var(--ngxsmk-color-on-surface);
        font-family: inherit;
        font-size: var(--ngxsmk-text-body-sm-size);
        line-height: var(--ngxsmk-text-body-sm-line);
        text-align: left;
        cursor: pointer;
        white-space: nowrap;
      }

      .ngxsmk-context-menu__item:hover:not(:disabled) {
        background: var(--ngxsmk-color-surface-hover);
      }

      .ngxsmk-context-menu__item:focus-visible {
        outline: none;
        box-shadow: var(--ngxsmk-focus-ring);
      }

      .ngxsmk-context-menu__item:disabled {
        opacity: var(--ngxsmk-opacity-disabled);
        cursor: not-allowed;
      }

      .ngxsmk-context-menu__divider {
        height: 1px;
        margin: var(--ngxsmk-space-1) 0;
        background: var(--ngxsmk-color-outline);
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NgxsmkContextMenu {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly destroyRef = inject(DestroyRef);

  readonly items = input.required<NgxsmkContextMenuItem[]>();
  readonly triggerRef = input<HTMLElement>();

  protected readonly visible = signal(false);
  protected readonly x = signal(0);
  protected readonly y = signal(0);

  protected readonly CONTEXT_MENU_MOTION: NgxsmkMotionState = {
    initial: { opacity: 0, y: -6 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -6 },
    transition: { duration: 0.14, ease: 'ease-out' },
  };

  private readonly presence = createPresence();
  protected readonly closing = this.presence.isClosing;

  constructor() {
    this.destroyRef.onDestroy(() => this.presence.forceClose());
  }

  @HostListener('contextmenu', ['$event'])
  protected onContextMenu(event: MouseEvent): void {
    event.preventDefault();
    this.show(event.clientX, event.clientY);
  }

  show(x: number, y: number): void {
    this.presence.open();
    this.x.set(x);
    this.y.set(y);
    this.visible.set(true);
  }

  hide(): void {
    if (!this.visible() || this.presence.isClosing()) return;
    const el = this.host.nativeElement.querySelector(
      '.ngxsmk-context-menu__list',
    ) as HTMLElement | null;
    void this.presence
      .close(() => playExit(el ?? this.host.nativeElement, this.CONTEXT_MENU_MOTION))
      .then((settled) => {
        if (settled) this.visible.set(false);
      });
  }

  protected onClick(event: Event): void {
    const target = (event.target as HTMLElement).closest('[data-action]') as HTMLElement | null;
    if (!target) return;
    const idx = Array.from(this.host.nativeElement.querySelectorAll('[data-action]')).indexOf(
      target,
    );
    if (idx >= 0) {
      const item = this.items()[idx];
      if (!item.disabled) {
        item.action();
      }
    }
    this.hide();
  }

  @HostListener('document:click', ['$event'])
  protected onDocumentClick(event: MouseEvent): void {
    const path = event.composedPath();
    if (!path.includes(this.host.nativeElement)) {
      this.hide();
    }
  }

  @HostListener('document:keydown.escape')
  protected onEscape(): void {
    this.hide();
  }
}
