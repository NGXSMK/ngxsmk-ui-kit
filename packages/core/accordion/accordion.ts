import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  booleanAttribute,
  computed,
  effect,
  inject,
  input,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { ngxsmkUniqueId } from '@ngxsmk/core/util';
import { loadMotion, normalizeEase, prefersReducedMotion } from '@ngxsmk/core/animation-core';

/**
 * Expandable section container.
 *
 * ```html
 * <ngxsmk-accordion>
 *   <ngxsmk-accordion-item label="Is it accessible?">Yes.</ngxsmk-accordion-item>
 *   <ngxsmk-accordion-item label="Is it styled?">Via tokens.</ngxsmk-accordion-item>
 * </ngxsmk-accordion>
 * ```
 */
@Component({
  standalone: true,
  selector: 'ngxsmk-accordion',
  template: `<ng-content />`,
  host: { class: 'ngxsmk-accordion' },
  styles: `
    :host {
      display: block;
      border: 1px solid var(--ngxsmk-accordion-border-color, var(--ngxsmk-color-outline));
      border-radius: var(--ngxsmk-accordion-radius, var(--ngxsmk-radius-lg));
      background: var(--ngxsmk-accordion-bg, var(--ngxsmk-color-surface));
      overflow: hidden;
    }
    :host([aria-disabled='true']),
    :is(button, input, select, textarea):disabled {
      opacity: var(--ngxsmk-opacity-disabled, 0.5);
      cursor: not-allowed;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NgxsmkAccordion {
  /** Allow several items open at once. */
  readonly multiple = input(false, { transform: booleanAttribute });

  /** Expand/collapse animation duration in seconds. Default `0.2`. */
  readonly accordionDuration = input<number>(0.2);

  /** Easing name or cubic-bezier array. Default `'ease-out'`. */
  readonly accordionEase = input<string | number[]>('ease-out');

  /** Animation mode: `'css'` (default, CSS grid transition) or `'motion'` (motion.dev animate). */
  readonly accordionAnimation = input<'css' | 'motion'>('css');

  private readonly expandedValues = signal<ReadonlySet<string>>(new Set());

  isExpanded(value: string): boolean {
    return this.expandedValues().has(value);
  }

  toggle(value: string): void {
    this.expandedValues.update((current) => {
      const next = new Set(current);
      if (next.has(value)) {
        next.delete(value);
      } else {
        if (!this.multiple()) {
          next.clear();
        }
        next.add(value);
      }
      return next;
    });
  }
}

@Component({
  standalone: true,
  selector: 'ngxsmk-accordion-item',
  template: `
    <h3 class="ngxsmk-accordion-item__heading">
      <button
        type="button"
        class="ngxsmk-accordion-item__trigger"
        [id]="triggerId"
        [disabled]="disabled()"
        [attr.aria-expanded]="expanded()"
        [attr.aria-controls]="panelId"
        (click)="accordion.toggle(itemValue())"
      >
        <span>{{ label() }}</span>
        <svg
          class="ngxsmk-accordion-item__chevron"
          viewBox="0 0 16 16"
          width="14"
          height="14"
          aria-hidden="true"
        >
          <path
            d="M4 6l4 4 4-4"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </button>
    </h3>
    <div
      class="ngxsmk-accordion-item__region"
      role="region"
      [id]="panelId"
      [attr.inert]="expanded() ? null : ''"
      [attr.aria-labelledby]="triggerId"
    >
      <div class="ngxsmk-accordion-item__content"><ng-content /></div>
    </div>
  `,
  host: {
    class: 'ngxsmk-accordion-item',
    '[attr.data-expanded]': 'expanded() ? "" : null',
    '[attr.data-disabled]': 'disabled() ? "" : null',
  },
  styles: `
    :host {
      display: block;
      font-family: var(--ngxsmk-font-sans);
    }

    :host(:not(:last-child)) {
      border-bottom: 1px solid var(--ngxsmk-accordion-border-color, var(--ngxsmk-color-outline));
    }

    .ngxsmk-accordion-item__heading {
      margin: 0;
    }

    .ngxsmk-accordion-item__trigger {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--ngxsmk-space-3);
      width: 100%;
      padding: var(--ngxsmk-space-4);
      border: none;
      background: transparent;
      color: var(--ngxsmk-color-on-surface);
      font-family: inherit;
      font-size: var(--ngxsmk-text-body-md-size);
      font-weight: var(--ngxsmk-font-weight-medium, 500);
      line-height: var(--ngxsmk-text-body-md-line);
      text-align: start;
      overflow-wrap: anywhere;
      transition: background-color var(--ngxsmk-duration-fast);
      cursor: pointer;
    }

    .ngxsmk-accordion-item__trigger[aria-expanded='true'] {
      font-weight: var(--ngxsmk-font-weight-semibold);
      color: var(--ngxsmk-color-primary);
    }

    .ngxsmk-accordion-item__trigger:enabled:hover {
      background: var(--ngxsmk-color-surface-hover);
    }

    .ngxsmk-accordion-item__trigger:disabled {
      opacity: var(--ngxsmk-opacity-disabled);
      cursor: not-allowed;
    }

    .ngxsmk-accordion-item__trigger:focus-visible {
      outline: var(--ngxsmk-space-0-5) solid var(--ngxsmk-color-ring);
      outline-offset: calc(-1 * var(--ngxsmk-space-0-5));
    }

    .ngxsmk-accordion-item__chevron {
      flex-shrink: 0;
      transition: transform var(--ngxsmk-duration-normal) var(--ngxsmk-ease-out);
    }

    :host([data-expanded]) .ngxsmk-accordion-item__chevron {
      transform: rotate(180deg);
    }

    .ngxsmk-accordion-item__region {
      display: grid;
      grid-template-rows: 0fr;
      transition: grid-template-rows var(--ngxsmk-duration-normal) var(--ngxsmk-ease-out);
    }

    :host([data-expanded]) .ngxsmk-accordion-item__region {
      grid-template-rows: 1fr;
    }

    .ngxsmk-accordion-item__content {
      overflow: hidden;
      min-height: 0;
      padding-inline: var(--ngxsmk-space-4);
      color: var(--ngxsmk-color-on-surface-variant);
      font-size: var(--ngxsmk-text-body-md-size);
      line-height: var(--ngxsmk-text-body-md-line);
    }

    :host([data-expanded]) .ngxsmk-accordion-item__content {
      padding-bottom: var(--ngxsmk-space-4);
    }

    @media (prefers-reduced-motion: reduce) {
      .ngxsmk-accordion-item__region,
      .ngxsmk-accordion-item__chevron {
        transition: none;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NgxsmkAccordionItem {
  protected readonly accordion = inject(NgxsmkAccordion);
  private readonly destroyRef = inject(DestroyRef);

  readonly label = input.required<string>();
  /** Identity within the accordion; defaults to a generated id. */
  readonly value = input('');
  readonly disabled = input(false, { transform: booleanAttribute });

  private readonly generatedValue = ngxsmkUniqueId('ngxsmk-accordion-item');
  protected readonly itemValue = computed(() => this.value() || this.generatedValue);

  protected readonly triggerId = ngxsmkUniqueId('ngxsmk-accordion-trigger');
  protected readonly panelId = ngxsmkUniqueId('ngxsmk-accordion-panel');

  protected readonly expanded = computed(() => this.accordion.isExpanded(this.itemValue()));

  private readonly regionRef = viewChild<ElementRef<HTMLElement>>('region');

  constructor() {
    // When motion.dev animation mode is enabled, use motion.animate for expand/collapse
    effect(() => {
      const mode = this.accordion.accordionAnimation();
      const expanded = this.expanded();
      if (mode !== 'motion') return;

      untracked(() => {
        void this.animateExpand(expanded);
      });
    });
  }

  private async animateExpand(expand: boolean): Promise<void> {
    if (prefersReducedMotion()) return;

    const region = this.regionRef()?.nativeElement;
    if (!region) return;

    const motion = await loadMotion();
    if (!motion) return;

    const duration = this.accordion.accordionDuration();
    const ease = normalizeEase(this.accordion.accordionEase());

    if (expand) {
      region.style.gridTemplateRows = '0fr';
      await motion.animate(region, { gridTemplateRows: '1fr' }, { duration, ease }).finished;
    } else {
      await motion.animate(region, { gridTemplateRows: '0fr' }, { duration, ease }).finished;
    }
  }
}
