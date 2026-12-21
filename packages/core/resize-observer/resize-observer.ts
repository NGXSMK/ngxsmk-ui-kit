import { Directive, inject, output, ElementRef, DestroyRef } from '@angular/core';
import { NgxsmkResizeObserverPool } from '@ngxsmk/cdk/resize-observer';

export interface NgxsmkResizeObserverSize {
  width: number;
  height: number;
}

@Directive({
  standalone: true,
  selector: '[ngxsmkResizeObserver]',
})
export class NgxsmkResizeObserver {
  private readonly el = inject(ElementRef<HTMLElement>);
  private readonly destroyRef = inject(DestroyRef);
  private readonly pool = inject(NgxsmkResizeObserverPool);
  readonly sizeChanged = output<NgxsmkResizeObserverSize>();

  constructor() {
    const unobserve = this.pool.observe(this.el.nativeElement, (entry) => {
      const { inlineSize, blockSize } = entry.borderBoxSize?.[0] ?? {
        inlineSize: entry.contentRect.width,
        blockSize: entry.contentRect.height,
      };
      this.sizeChanged.emit({
        width: Math.round(inlineSize),
        height: Math.round(blockSize),
      });
    });
    this.destroyRef.onDestroy(unobserve);
  }
}
