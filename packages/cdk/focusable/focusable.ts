/** Selector matching elements that can receive keyboard focus. */
export const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
  '[contenteditable="true"]',
].join(', ');

/** Best-effort tab-stop candidates inside `container`, in DOM order (not tabindex order). */
export function getFocusable(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
    (el) =>
      (!el.hasAttribute('tabindex') || el.tabIndex >= 0) &&
      !el.matches(':disabled') &&
      (el.offsetParent !== null ||
        el.getClientRects().length > 0 ||
        el === el.ownerDocument.activeElement) &&
      !['hidden', 'collapse'].includes(
        el.ownerDocument.defaultView?.getComputedStyle(el).visibility ?? '',
      ),
  );
}
