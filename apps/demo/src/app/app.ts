import { ViewportScroller } from '@angular/common';
import { NgxsmkLink } from '@ngxsmk/core/link';
import {
  ChangeDetectionStrategy,
  Component,
  HostListener,
  effect,
  inject,
  signal,
} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NgxsmkToaster } from '@ngxsmk/core/toast';
import { NgxsmkThemeModeService } from '@ngxsmk/theme/mode';
import { SeoService } from './seo.service';
import { CommandPalette } from './core/command-palette';
import { CommandPaletteService } from './core/command-palette.service';
import { ScrollToTop } from './core/scroll-to-top';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgxsmkLink, RouterOutlet, NgxsmkToaster, CommandPalette, ScrollToTop],
  template: `
    <a ngxsmk-link class="skip-link" href="#main-content">Skip to content</a>
    <router-outlet />
    <ngxsmk-toaster />
    @defer (when paletteLoaded()) {
      <app-command-palette />
    }
    @defer (on idle) {
      <app-scroll-to-top />
    }
  `,
  styles: `
    .skip-link {
      position: absolute;
      inset-inline-start: var(--ngxsmk-space-3, 0.75rem);
      top: var(--ngxsmk-space-3, 0.75rem);
      z-index: calc(var(--ngxsmk-z-tour, 1800) + 10);
      padding: 0.5rem 0.875rem;
      border-radius: var(--radius-md, 8px);
      background: var(--brand-primary);
      color: var(--brand-on-primary);
      font-family: var(--font-family-body);
      font-size: 0.84rem;
      font-weight: 600;
      text-decoration: none;
      transform: translateY(-200%);
      transition: transform 0.15s ease;
    }
    .skip-link:focus {
      transform: translateY(0);
      outline: 2px solid var(--brand-accent);
      outline-offset: 2px;
    }
  `,
})
export class App {
  protected readonly theme = inject(NgxsmkThemeModeService);
  private readonly seo = inject(SeoService);
  private readonly paletteService = inject(CommandPaletteService);

  protected readonly paletteLoaded = signal(false);

  constructor() {
    inject(ViewportScroller).setOffset([0, 76]);
    this.seo.init();
    let stored: string | null = null;
    try {
      stored = document.defaultView?.localStorage?.getItem('ngxsmk-theme-mode') ?? null;
    } catch {
      /* noop */
    }
    if (!stored) {
      this.theme.setMode('light');
    }

    effect(() => {
      if (this.paletteService.openRequest() > 0 && !this.paletteLoaded()) {
        this.paletteLoaded.set(true);
      }
    });
  }

  @HostListener('window:keydown', ['$event'])
  protected handleGlobalShortcut(event: KeyboardEvent): void {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      if (!this.paletteLoaded()) {
        this.paletteLoaded.set(true);
      }
      this.paletteService.toggle();
    }
  }
}
