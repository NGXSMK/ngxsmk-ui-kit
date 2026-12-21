import { NgxsmkFieldLabel } from '@ngxsmk/core/field-label';
import { NgxsmkSelect } from '@ngxsmk/core/select';
import { NgxsmkInputDirective } from '@ngxsmk/core/input';
import { NgxsmkColorPicker } from '@ngxsmk/core/color-picker';
import { NgxsmkText } from '@ngxsmk/core/text';
import { ChangeDetectionStrategy, Component, computed, input, model } from '@angular/core';
import { NgxsmkSwitch } from '@ngxsmk/core/switch';
import { NgxsmkVisuallyHidden } from '@ngxsmk/core/visually-hidden';

export interface PropOption {
  value: string;
  label?: string;
  disabled?: boolean;
}

export type PropControl = 'text' | 'textarea' | 'number' | 'boolean' | 'select' | 'color';

export interface PropDescriptor {
  /** Input name on the component. */
  name: string;
  /** Human label; falls back to `name`. */
  label?: string;
  /** Which editor to render. Defaults to `text`. */
  control?: PropControl;
  /** Value used when the prop is omitted from generated code. */
  default?: unknown;
  /** Options for `select` controls. */
  options?: PropOption[];
  /** Short help text shown under the control. */
  description?: string;
}

/**
 * Config-driven editor for a component's inputs. Pass a list of
 * `PropDescriptor`s and a two-way `values` record; it renders one control per
 * descriptor and writes edits back into `values`. Adding support for a new
 * component is purely data - no template changes required.
 */
@Component({
  selector: 'ngxsmk-prop-panel',
  standalone: true,
  imports: [
    NgxsmkFieldLabel,
    NgxsmkSelect,
    NgxsmkInputDirective,
    NgxsmkColorPicker,
    NgxsmkText,
    NgxsmkSwitch,
    NgxsmkVisuallyHidden,
  ],
  template: `
    <div class="ngxsmk-prop-panel">
      @for (d of descriptors(); track d.name) {
        <div class="ngxsmk-prop-panel__row">
          <label
            ngxsmkFieldLabel
            [id]="d.name + '-label'"
            class="ngxsmk-prop-panel__label"
            [attr.for]="d.name"
          >
            {{ d.label ?? d.name }}
          </label>

          <div class="ngxsmk-prop-panel__control">
            @switch (d.control ?? 'text') {
              @case ('boolean') {
                <ngxsmk-switch [checked]="!!values()[d.name]" (changed)="set(d.name, $event)"
                  ><span ngxsmkVisuallyHidden>{{ d.label ?? d.name }}</span></ngxsmk-switch
                >
              }
              @case ('select') {
                <ngxsmk-select
                  [ariaLabelledby]="d.name + '-label'"
                  [options]="options()[d.name]"
                  [value]="values()[d.name]"
                  (changed)="set(d.name, $event)"
                />
              }
              @case ('number') {
                <input
                  ngxsmkInput
                  [id]="d.name"
                  type="number"
                  class="ngxsmk-prop-panel__input"
                  [value]="values()[d.name]"
                  (input)="set(d.name, toNumber($any($event.target).value))"
                />
              }
              @case ('textarea') {
                <textarea
                  ngxsmkInput
                  [id]="d.name"
                  class="ngxsmk-prop-panel__input"
                  [value]="values()[d.name]"
                  (input)="set(d.name, $any($event.target).value)"
                ></textarea>
              }
              @case ('color') {
                <ngxsmk-color-picker
                  [ariaLabel]="d.label ?? d.name"
                  [value]="values()[d.name]"
                  (changed)="set(d.name, $event)"
                />
              }
              @default {
                <input
                  ngxsmkInput
                  [id]="d.name"
                  type="text"
                  class="ngxsmk-prop-panel__input"
                  [value]="values()[d.name]"
                  (input)="set(d.name, $any($event.target).value)"
                />
              }
            }
          </div>

          @if (d.description) {
            <ngxsmk-text variant="inherit" color="inherit" class="ngxsmk-prop-panel__hint">{{
              d.description
            }}</ngxsmk-text>
          }
        </div>
      }
    </div>
  `,
  styles: `
    :host {
      display: block;
    }
    .ngxsmk-prop-panel {
      display: flex;
      flex-direction: column;
      gap: var(--ngxsmk-space-3, 0.75rem);
    }
    .ngxsmk-prop-panel__row {
      display: grid;
      grid-template-columns: 7rem minmax(0, 1fr);
      grid-template-areas: 'label control' 'label hint';
      column-gap: var(--ngxsmk-space-3, 0.75rem);
      row-gap: 0.15rem;
      align-items: center;
    }
    .ngxsmk-prop-panel__label {
      grid-area: label;
      font-size: var(--ngxsmk-text-body-sm-size);
      font-weight: 600;
      color: var(--ngxsmk-color-on-surface-variant, #71717a);
    }
    .ngxsmk-prop-panel__control {
      grid-area: control;
    }
    .ngxsmk-prop-panel__hint {
      grid-area: hint;
      margin: 0;
      font-size: var(--ngxsmk-text-body-sm-size);
      color: var(--ngxsmk-color-on-surface-variant, #71717a);
      opacity: 0.85;
    }
    .ngxsmk-prop-panel__input {
      width: 100%;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NgxsmkPropPanel {
  readonly descriptors = input.required<PropDescriptor[]>();
  protected readonly options = computed(() =>
    Object.fromEntries(
      this.descriptors().map((d) => [
        d.name,
        (d.options ?? []).map((o) => ({ ...o, label: o.label ?? o.value })),
      ]),
    ),
  );
  readonly values = model<Record<string, unknown>>({});

  set(name: string, value: unknown): void {
    this.values.update((v) => ({ ...v, [name]: value }));
  }

  toNumber(raw: string): number | null {
    if (raw === '' || raw == null) {
      return null;
    }
    const n = Number(raw);
    return Number.isNaN(n) ? null : n;
  }
}
