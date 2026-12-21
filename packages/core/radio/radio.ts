import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  computed,
  forwardRef,
  inject,
  input,
  model,
} from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { ngxsmkUniqueId } from '@ngxsmk/core/util';
import { CvaBase } from '@ngxsmk/cdk/cva-base';

/**
 * Groups `ngxsmk-radio` children and holds the selected value.
 *
 * ```html
 * <ngxsmk-radio-group [(value)]="plan">
 *   <ngxsmk-radio value="free">Free</ngxsmk-radio>
 *   <ngxsmk-radio value="pro">Pro</ngxsmk-radio>
 * </ngxsmk-radio-group>
 * ```
 */
@Component({
  standalone: true,
  selector: 'ngxsmk-radio-group',
  template: `<ng-content />`,
  host: {
    class: 'ngxsmk-radio-group',
    role: 'radiogroup',
    '[attr.data-orientation]': 'orientation()',
  },
  styles: `
    :host {
      display: flex;
      gap: var(--ngxsmk-space-3);
    }
    :host([data-orientation='vertical']) {
      flex-direction: column;
      gap: var(--ngxsmk-space-2);
    }
    :host([aria-disabled='true']),
    :is(button, input, select, textarea):disabled {
      opacity: var(--ngxsmk-opacity-disabled, 0.5);
      cursor: not-allowed;
    }
    :host([aria-invalid='true']),
    :host(.ng-invalid.ng-touched) {
      --ngxsmk-color-outline-strong: var(--ngxsmk-color-error);
      --ngxsmk-color-outline: var(--ngxsmk-color-error);
      --ngxsmk-focus-ring: var(--ngxsmk-focus-ring-error);
    }
  `,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => NgxsmkRadioGroup),
      multi: true,
    },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NgxsmkRadioGroup extends CvaBase<unknown> {
  readonly value = model<unknown>(null);
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly orientation = input<'horizontal' | 'vertical'>('vertical');

  /** Shared native `name` so the browser treats the radios as one group. */
  readonly name = ngxsmkUniqueId('ngxsmk-radio-group');

  protected inputDisabled(): boolean {
    return this.disabled();
  }

  select(value: unknown): void {
    this.value.set(value);
    this.emitChange(value);
  }

  /** Exposed for child radio components to call on blur. */
  touch(): void {
    this.emitTouched();
  }

  writeValue(value: unknown): void {
    this.value.set(value);
  }
}

/** Single option inside an `ngxsmk-radio-group`. */
@Component({
  standalone: true,
  selector: 'ngxsmk-radio',
  template: `
    <label class="ngxsmk-radio__wrapper">
      <input
        class="ngxsmk-radio__native"
        type="radio"
        [name]="group.name"
        [checked]="checked()"
        [disabled]="isDisabled()"
        (change)="group.select(value())"
        (blur)="group.touch()"
      />
      <span class="ngxsmk-radio__circle" aria-hidden="true"></span>
      <span class="ngxsmk-radio__label"><ng-content /></span>
    </label>
  `,
  host: {
    class: 'ngxsmk-radio',
    '[attr.data-checked]': 'checked() ? "" : null',
    '[attr.data-disabled]': 'isDisabled() ? "" : null',
  },
  styles: `
    :host {
      display: inline-block;
    }

    .ngxsmk-radio__wrapper {
      display: inline-flex;
      align-items: center;
      min-block-size: var(--ngxsmk-control-height);
      gap: var(--ngxsmk-space-2);
      cursor: pointer;
      font-family: var(--ngxsmk-font-sans);
      font-size: var(--ngxsmk-text-body-md-size);
      line-height: var(--ngxsmk-text-body-md-line);
      color: var(--ngxsmk-color-on-surface);
    }

    :host([data-disabled]) .ngxsmk-radio__wrapper {
      cursor: not-allowed;
      opacity: var(--ngxsmk-opacity-disabled);
    }

    .ngxsmk-radio__native {
      position: absolute;
      width: 1px;
      height: 1px;
      margin: -1px;
      padding: 0;
      border: 0;
      overflow: hidden;
      clip-path: inset(100%);
      white-space: nowrap;
    }

    .ngxsmk-radio__circle {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: var(--ngxsmk-radio-size, 1.125rem);
      height: var(--ngxsmk-radio-size, 1.125rem);
      flex-shrink: 0;
      box-sizing: border-box;
      border: 1.5px solid var(--ngxsmk-radio-border, var(--ngxsmk-color-outline-strong));
      border-radius: var(--ngxsmk-radius-full);
      background: var(--ngxsmk-color-surface);
      transition: border-color var(--ngxsmk-duration-fast) var(--ngxsmk-ease-out);
    }

    .ngxsmk-radio__circle::after {
      content: '';
      width: var(--ngxsmk-radio-dot-size, 0.5rem);
      height: var(--ngxsmk-radio-dot-size, 0.5rem);
      border-radius: var(--ngxsmk-radius-full);
      background: var(--ngxsmk-color-primary);
      transform: scale(0);
      transition: transform var(--ngxsmk-duration-fast) var(--ngxsmk-ease-out);
    }

    :host([data-checked]) .ngxsmk-radio__circle {
      border-color: var(--ngxsmk-color-primary);
    }
    :host([data-checked]) .ngxsmk-radio__circle::after {
      transform: scale(1);
    }

    @media (hover: hover) {
      :host(:not([data-disabled])) .ngxsmk-radio__wrapper:hover .ngxsmk-radio__circle {
        outline: var(--ngxsmk-space-px, 1px) solid var(--ngxsmk-color-primary);
        outline-offset: var(--ngxsmk-space-1);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .ngxsmk-radio__circle,
      .ngxsmk-radio__circle::after {
        transition: none;
      }
    }

    .ngxsmk-radio__native:focus-visible + .ngxsmk-radio__circle {
      outline: none;
      box-shadow: var(--ngxsmk-focus-ring);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NgxsmkRadio {
  protected readonly group = inject(NgxsmkRadioGroup);

  readonly value = input.required<unknown>();
  readonly disabled = input(false, { transform: booleanAttribute });

  protected readonly checked = computed(() => this.group.value() === this.value());
  protected readonly isDisabled = computed(() => this.disabled() || this.group.isDisabled());
}
