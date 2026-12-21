import { Injectable } from '@angular/core';
import {
  ButtonRenderer,
  type NgxsmkButtonSize,
  type NgxsmkButtonVariant,
} from '@ngxsmk/core/button';

/**
 * Ionic adapter for `@ngxsmk/core/button` — wraps `ion-button` instead of
 * native `<button>`. Kept in a dedicated secondary entry point so standard
 * web consumers of `@ngxsmk/core/button` do not pay for Ionic adapter code.
 */
@Injectable()
export class NgxsmkIonicButtonRenderer implements ButtonRenderer {
  applyVariant(_variant: NgxsmkButtonVariant, _size: NgxsmkButtonSize): void {
    // Ionic variant mapping is applied by host/wrapper integration.
  }

  applyIconOnly(_iconOnly: boolean): void {
    // Ionic icon-only buttons use slot="icon-only".
  }

  applyDisabled(_disabled: boolean): void {
    // Handled via [disabled] property binding on ion-button.
  }

  createSpinner(_host: HTMLElement): void {
    // Ionic ion-button manages its own loading indicator.
  }

  removeSpinner(_host: HTMLElement): void {
    // Ionic ion-button manages its own loading indicator.
  }
}
