import {
  DestroyRef,
  Directive,
  ElementRef,
  Injectable,
  inject,
  input,
  output,
} from '@angular/core';

export type ResizeObserverCallbackFn = (entry: ResizeObserverEntry) => void;

/**
 * Shared `ResizeObserver` pool so many components/directives reuse a single
 * native browser observer instead of allocating one observer per element.
 */
@Injectable({ providedIn: 'root' })
export class NgxsmkResizeObserverPool {
  private observer: ResizeObserver | null = null;
  private readonly listeners = new Map<Element, Set<ResizeObserverCallbackFn>>();

  observe(element: Element, callback: ResizeObserverCallbackFn): () => void {
    if (typeof window === 'undefined' || !('ResizeObserver' in window)) {
      return () => {
        /* SSR / unsupported */
      };
    }

    if (!this.observer) {
      this.observer = new ResizeObserver((entries) => {
        for (const entry of entries) {
          const cbs = entry.target
            ? this.listeners.get(entry.target)
            : this.listeners.size === 1
              ? this.listeners.values().next().value
              : undefined;
          if (!cbs) continue;
          for (const cb of cbs) {
            cb(entry);
          }
        }
      });
    }

    let set = this.listeners.get(element);
    if (!set) {
      set = new Set();
      this.listeners.set(element, set);
      this.observer.observe(element);
    }
    set.add(callback);

    return () => {
      const current = this.listeners.get(element);
      if (!current) return;
      current.delete(callback);
      if (current.size === 0) {
        this.listeners.delete(element);
        if (typeof this.observer?.unobserve === 'function') {
          this.observer.unobserve(element);
        }
      }
      if (this.listeners.size === 0 && this.observer) {
        this.observer.disconnect();
        this.observer = null;
      }
    };
  }
}

/**
 * Emits when the host element's dimensions change.
 *
 * ```html
 * <div [ngxsmkResizeObserver] (resized)="onResize($event)">…</div>
 * ```
 */
@Directive({
  standalone: true,
  selector: '[ngxsmkResizeObserver]',
})
export class NgxsmkResizeObserver {
  private readonly elementRef = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly destroyRef = inject(DestroyRef);
  private readonly pool = inject(NgxsmkResizeObserverPool);

  readonly debounceMs = input<number>(0);
  readonly resized = output<ResizeObserverEntry>();

  private timeoutId: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    const unobserve = this.pool.observe(this.elementRef.nativeElement, (entry) => {
      const debounce = this.debounceMs();
      if (debounce > 0) {
        if (this.timeoutId) {
          clearTimeout(this.timeoutId);
        }
        this.timeoutId = setTimeout(() => {
          this.resized.emit(entry);
        }, debounce);
      } else {
        this.resized.emit(entry);
      }
    });

    this.destroyRef.onDestroy(() => {
      if (this.timeoutId) {
        clearTimeout(this.timeoutId);
      }
      unobserve();
    });
  }
}
