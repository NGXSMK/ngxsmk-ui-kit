import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  signal,
  ElementRef,
  DestroyRef,
} from '@angular/core';
import { NgxsmkIntersectionObserverPool } from '@ngxsmk/cdk/intersection-observer';

@Component({
  standalone: true,
  selector: 'ngxsmk-lazy-load',
  template: `
    @if (visible()) {
      <ng-content />
    }
  `,
  host: { class: 'ngxsmk-lazy-load' },
  styles: `
    :host {
      display: contents;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NgxsmkLazyLoad {
  readonly rootMargin = input('200px');
  private readonly el = inject(ElementRef<HTMLElement>);
  private readonly destroyRef = inject(DestroyRef);
  private readonly pool = inject(NgxsmkIntersectionObserverPool);
  protected readonly visible = signal(false);

  constructor() {
    let unobserve: (() => void) | null = null;
    unobserve = this.pool.observe(
      this.el.nativeElement,
      { rootMargin: this.rootMargin() },
      (entry) => {
        if (entry.isIntersecting) {
          this.visible.set(true);
          unobserve?.();
          unobserve = null;
        }
      },
    );
    this.destroyRef.onDestroy(() => {
      unobserve?.();
      unobserve = null;
    });
  }
}
