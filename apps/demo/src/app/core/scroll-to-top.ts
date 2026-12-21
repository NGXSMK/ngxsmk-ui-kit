import { NgxsmkButton } from '@ngxsmk/core/button';
import { Component, HostListener, signal, ChangeDetectionStrategy } from '@angular/core';

@Component({
  imports: [NgxsmkButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-scroll-to-top',
  standalone: true,
  template: `
    @if (show()) {
      <button
        ngxsmk-button
        variant="ghost"
        size="sm"
        iconOnly
        type="button"
        class="ngxsmk-back-to-top"
        aria-label="Scroll to top"
        title="Back to top"
        (click)="scrollToTop()"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2.2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <polyline points="18 15 12 9 6 15"></polyline>
        </svg>
      </button>
    }
  `,
  styles: `
    .ngxsmk-back-to-top {
      position: fixed;
      bottom: 1.5rem;
      right: 1.5rem;
      z-index: var(--ngxsmk-z-banner, 1100);
      width: 2.4rem;
      height: 2.4rem;
      border-radius: 9999px;
      border: 1px solid var(--color-border);
      background: var(--color-bg-card);
      color: var(--color-text-muted);
      box-shadow: var(--shadow-md);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition:
        transform 0.15s ease,
        background-color 0.15s ease,
        border-color 0.15s ease,
        color 0.15s ease;
    }

    .ngxsmk-back-to-top:hover {
      transform: translateY(-2px);
      background: var(--brand-primary);
      border-color: var(--brand-primary);
      color: var(--brand-on-primary);
    }

    .ngxsmk-back-to-top:focus-visible {
      outline: 2px solid var(--brand-accent);
      outline-offset: 2px;
    }
  `,
})
export class ScrollToTop {
  protected readonly show = signal(false);

  @HostListener('window:scroll', [])
  protected onWindowScroll(): void {
    const scrollY = window.scrollY || document.documentElement.scrollTop || 0;
    this.show.set(scrollY > 320);
  }

  protected scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
