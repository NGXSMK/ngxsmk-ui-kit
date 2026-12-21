import { Injectable, Renderer2, inject } from '@angular/core';
import { ButtonRenderer } from './button-renderer';
import { NgxsmkButtonSize, NgxsmkButtonVariant } from './button';

/**
 * Default web renderer for the button. Applies CSS classes and creates
 * a `<span>` spinner element. This is the current behavior, extracted
 * behind the `ButtonRenderer` seam.
 */
@Injectable()
export class NgxsmkDefaultButtonRenderer implements ButtonRenderer {
  private readonly renderer = inject(Renderer2);
  private spinner: HTMLElement | null = null;

  applyVariant(_variant: NgxsmkButtonVariant, _size: NgxsmkButtonSize): void {
    // Variants are applied via data-attributes in the host binding —
    // the CSS file maps data-variant="primary" to visual styles.
  }

  applyIconOnly(_iconOnly: boolean): void {
    // Handled via host binding [attr.data-icon-only]
  }

  applyDisabled(_disabled: boolean): void {
    // Handled via host binding [attr.disabled] and [attr.aria-disabled]
  }

  createSpinner(host: HTMLElement): void {
    if (this.spinner) return;
    this.spinner = this.renderer.createElement('span');
    this.renderer.addClass(this.spinner, 'ngxsmk-button__spinner');
    this.renderer.setAttribute(this.spinner, 'aria-hidden', 'true');
    this.renderer.insertBefore(host, this.spinner, host.firstChild);
  }

  removeSpinner(host: HTMLElement): void {
    if (this.spinner) {
      this.renderer.removeChild(host, this.spinner);
      this.spinner = null;
    }
  }
}

/** @deprecated Use NgxsmkDefaultButtonRenderer instead */
export const DefaultButtonRenderer = NgxsmkDefaultButtonRenderer;
