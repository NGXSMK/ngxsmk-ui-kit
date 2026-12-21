import { Directive, inject, output, ElementRef, DestroyRef } from '@angular/core';
import { NgxsmkIntersectionObserverPool } from '@ngxsmk/cdk/intersection-observer';

@Directive({
  standalone: true,
  selector: '[ngxsmkIntersectionObserver]',
})
export class NgxsmkIntersectionObserver {
  private readonly el = inject(ElementRef<HTMLElement>);
  private readonly destroyRef = inject(DestroyRef);
  private readonly pool = inject(NgxsmkIntersectionObserverPool);
  readonly intersected = output<boolean>();

  constructor() {
    const unobserve = this.pool.observe(this.el.nativeElement, {}, (entry) => {
      this.intersected.emit(entry.isIntersecting);
    });
    this.destroyRef.onDestroy(unobserve);
  }
}
