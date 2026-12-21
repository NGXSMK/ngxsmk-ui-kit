import {
  DestroyRef,
  Directive,
  ElementRef,
  Injectable,
  effect,
  inject,
  input,
  output,
} from '@angular/core';

export type IntersectionObserverCallbackFn = (entry: IntersectionObserverEntry) => void;

interface ObserverBucket {
  observer: IntersectionObserver;
  listeners: Map<Element, Set<IntersectionObserverCallbackFn>>;
}

/**
 * Shared `IntersectionObserver` pool keyed by `(rootMargin, threshold)` so
 * pages with many observed elements reuse native browser observers.
 */
@Injectable({ providedIn: 'root' })
export class NgxsmkIntersectionObserverPool {
  private readonly buckets = new Map<string, ObserverBucket>();

  observe(
    element: Element,
    options: { rootMargin?: string; threshold?: number | number[] },
    callback: IntersectionObserverCallbackFn,
  ): () => void {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return () => {
        /* SSR / unsupported */
      };
    }

    const rootMargin = options.rootMargin ?? '0px';
    const threshold = options.threshold ?? 0;
    const thresholdKey = Array.isArray(threshold) ? threshold.join(',') : String(threshold);
    const key = `${rootMargin}|${thresholdKey}`;

    let bucket = this.buckets.get(key);
    if (!bucket) {
      const listeners = new Map<Element, Set<IntersectionObserverCallbackFn>>();
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            const cbs = entry.target
              ? listeners.get(entry.target)
              : listeners.size === 1
                ? listeners.values().next().value
                : undefined;
            if (!cbs) continue;
            for (const cb of cbs) {
              cb(entry);
            }
          }
        },
        { rootMargin, threshold },
      );
      bucket = { observer, listeners };
      this.buckets.set(key, bucket);
    }

    let set = bucket.listeners.get(element);
    if (!set) {
      set = new Set();
      bucket.listeners.set(element, set);
      bucket.observer.observe(element);
    }
    set.add(callback);

    return () => {
      const currentBucket = this.buckets.get(key);
      if (!currentBucket) return;
      const current = currentBucket.listeners.get(element);
      if (!current) return;
      current.delete(callback);
      if (current.size === 0) {
        currentBucket.listeners.delete(element);
        if (typeof currentBucket.observer.unobserve === 'function') {
          currentBucket.observer.unobserve(element);
        }
      }
      if (currentBucket.listeners.size === 0) {
        currentBucket.observer.disconnect();
        this.buckets.delete(key);
      }
    };
  }
}

/**
 * Monitors the visibility of an element relative to the viewport or a parent container.
 *
 * ```html
 * <div [ngxsmkIntersectionObserver] (intersecting)="onIntersect($event)">…</div>
 * ```
 */
@Directive({
  standalone: true,
  selector: '[ngxsmkIntersectionObserver]',
})
export class NgxsmkIntersectionObserver {
  private readonly elementRef = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly destroyRef = inject(DestroyRef);
  private readonly pool = inject(NgxsmkIntersectionObserverPool);

  readonly rootMargin = input<string>('0px');
  readonly threshold = input<number | number[]>(0);

  readonly intersecting = output<boolean>();
  readonly intersection = output<IntersectionObserverEntry>();

  private unobserve: (() => void) | null = null;

  constructor() {
    effect(() => {
      this.cleanup();
      this.unobserve = this.pool.observe(
        this.elementRef.nativeElement,
        {
          rootMargin: this.rootMargin(),
          threshold: this.threshold(),
        },
        (entry) => {
          this.intersecting.emit(entry.isIntersecting);
          this.intersection.emit(entry);
        },
      );
    });

    this.destroyRef.onDestroy(() => {
      this.cleanup();
    });
  }

  private cleanup(): void {
    if (this.unobserve) {
      this.unobserve();
      this.unobserve = null;
    }
  }
}
