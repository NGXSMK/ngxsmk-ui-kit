import { NgxsmkInputDirective } from '@ngxsmk/core/input';
import { NgxsmkButton } from '@ngxsmk/core/button';
import { NgxsmkCode } from '@ngxsmk/core/code';
import { NgxsmkKbd } from '@ngxsmk/core/kbd';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  ViewChild,
  effect,
  inject,
  signal,
} from '@angular/core';
import { Router } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { ComponentRegistry, SearchResult } from './component-registry';
import { CommandPaletteService } from './command-palette.service';

interface QuickLink {
  label: string;
  description: string;
  route: string;
  tag: string;
}

const QUICK_LINKS: QuickLink[] = [
  {
    label: 'Component Explorer',
    description: 'Browse all 260+ components',
    route: '/showcase/explorer',
    tag: 'Catalog',
  },
  {
    label: 'Documentation',
    description: 'Installation, signals, theming & SSR',
    route: '/docs',
    tag: 'Guide',
  },
  {
    label: 'API Reference',
    description: 'Full inputs, outputs & entry points',
    route: '/api',
    tag: 'Reference',
  },
  {
    label: 'Interactive Playground',
    description: 'Tweak props & copy code live',
    route: '/playground/component',
    tag: 'Live',
  },
  {
    label: 'Theme Studio',
    description: 'Customize tokens, presets & dark mode',
    route: '/themes',
    tag: 'Tokens',
  },
  {
    label: 'Page Templates',
    description: '14 responsive starter layouts',
    route: '/templates',
    tag: 'Starters',
  },
];

@Component({
  selector: 'app-command-palette',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgxsmkInputDirective, NgxsmkButton, NgxsmkCode, NgxsmkKbd, TranslatePipe],
  template: `
    @if (isOpen()) {
      <div
        class="cmd-overlay"
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        (click)="close()"
        tabindex="-1"
        (keydown.escape)="close()"
      >
        <!-- eslint-disable-next-line @angular-eslint/template/click-events-have-key-events, @angular-eslint/template/interactive-supports-focus -->
        <div class="cmd-dialog" (click)="$event.stopPropagation()">
          <div class="cmd-header">
            <svg
              class="cmd-search-icon"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <input
              ngxsmkInput
              #searchInput
              type="text"
              class="cmd-input"
              [attr.placeholder]="'search.placeholder' | translate"
              [value]="query()"
              (input)="onInput(searchInput.value)"
              (keydown)="onKeydown($event)"
            />
            <button
              ngxsmk-button
              variant="ghost"
              size="sm"
              type="button"
              class="cmd-esc-hint"
              (click)="close()"
            >
              ESC
            </button>
          </div>

          <div class="cmd-results">
            @if (query().trim().length > 0) {
              @if (results().length > 0) {
                <div class="cmd-section-label">Components ({{ results().length }})</div>
                @for (result of results(); track result.item.name; let idx = $index) {
                  <button
                    ngxsmk-button
                    variant="ghost"
                    size="sm"
                    type="button"
                    class="cmd-item"
                    [class.active]="idx === activeIndex()"
                    (mouseenter)="activeIndex.set(idx)"
                    (click)="selectResult(result)"
                  >
                    <div class="cmd-item-left">
                      <span class="cmd-item-name">{{ displayName(result.item.name) }}</span>
                      @if (result.item.selector) {
                        <code ngxsmk-code class="cmd-item-selector">{{
                          result.item.selector
                        }}</code>
                      }
                    </div>
                    <span class="cmd-item-cat">{{ categoryLabel(result.item.category) }}</span>
                  </button>
                }
              } @else {
                <div class="cmd-empty">
                  {{ 'search.noResults' | translate: { query: query() } }}
                </div>
              }
            } @else {
              @if (recentSearches().length > 0) {
                <div class="cmd-section-label">{{ 'search.recent' | translate }}</div>
                <div class="cmd-recent-row">
                  @for (recent of recentSearches(); track recent) {
                    <button
                      ngxsmk-button
                      variant="ghost"
                      size="sm"
                      type="button"
                      class="cmd-recent-chip"
                      (click)="doSearch(recent)"
                    >
                      {{ recent }}
                    </button>
                  }
                </div>
              }

              <div class="cmd-section-label">Quick Jump</div>
              @for (link of quickLinks; track link.route; let idx = $index) {
                <button
                  ngxsmk-button
                  variant="ghost"
                  size="sm"
                  type="button"
                  class="cmd-item"
                  [class.active]="idx === activeIndex()"
                  (mouseenter)="activeIndex.set(idx)"
                  (click)="selectQuickLink(link)"
                >
                  <div class="cmd-item-left">
                    <span class="cmd-item-name">{{ link.label }}</span>
                    <span class="cmd-item-desc">{{ link.description }}</span>
                  </div>
                  <span class="cmd-item-cat">{{ link.tag }}</span>
                </button>
              }
            }
          </div>

          <div class="cmd-footer">
            <span class="cmd-footer-hint"
              ><kbd ngxsmk-kbd>↑</kbd><kbd ngxsmk-kbd>↓</kbd> Navigate</span
            >
            <span class="cmd-footer-hint"><kbd ngxsmk-kbd>↵</kbd> Open</span>
            <span class="cmd-footer-hint"><kbd ngxsmk-kbd>esc</kbd> Close</span>
          </div>
        </div>
      </div>
    }
  `,
  styles: `
    .cmd-overlay {
      position: fixed;
      inset: 0;
      z-index: var(--ngxsmk-z-modal, 1400);
      background: rgba(9, 9, 11, 0.52);
      backdrop-filter: blur(6px);
      -webkit-backdrop-filter: blur(6px);
      display: flex;
      align-items: flex-start;
      justify-content: center;
      padding: min(12vh, 5rem) 1rem 1rem;
      animation: cmd-fade 0.12s ease-out;
    }

    @keyframes cmd-fade {
      from {
        opacity: 0;
      }
      to {
        opacity: 1;
      }
    }

    .cmd-dialog {
      width: 100%;
      max-width: 580px;
      background: var(--color-bg-card);
      border: 1px solid var(--color-border-light);
      border-radius: var(--radius-lg);
      box-shadow: var(--shadow-xl);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      max-height: min(480px, 76vh);
      animation: cmd-scale 0.14s cubic-bezier(0.16, 1, 0.3, 1);
    }

    @keyframes cmd-scale {
      from {
        opacity: 0;
        transform: translateY(-6px) scale(0.98);
      }
      to {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
    }

    .cmd-header {
      display: flex;
      align-items: center;
      gap: 0.7rem;
      padding: 0 1rem;
      height: 50px;
      border-bottom: 1px solid var(--color-border);
      background: var(--color-bg-card);
    }

    .cmd-search-icon {
      color: var(--color-text-dim);
      flex-shrink: 0;
    }

    .cmd-input {
      flex: 1;
      min-width: 0;
      height: 100%;
      border: none !important;
      outline: none !important;
      box-shadow: none !important;
      background: transparent !important;
      padding: 0 !important;
      font-family: inherit;
      font-size: 0.9rem;
      color: var(--color-text-main);
    }

    .cmd-input::placeholder {
      color: var(--color-text-dim);
    }

    .cmd-esc-hint {
      font-family: var(--font-family-mono);
      font-size: 0.66rem;
      font-weight: 600;
      color: var(--color-text-dim);
      border: 1px solid var(--color-border);
      padding: 0.16rem 0.42rem;
      border-radius: 5px;
      background: var(--color-bg-sidebar);
      cursor: pointer;
    }

    .cmd-esc-hint:hover {
      color: var(--color-text-main);
      border-color: var(--color-border-light);
    }

    .cmd-results {
      flex: 1;
      overflow-y: auto;
      padding: 0.5rem;
      display: flex;
      flex-direction: column;
      gap: 0.12rem;
    }

    .cmd-section-label {
      font-family: var(--font-family-mono);
      font-size: 0.66rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.07em;
      color: var(--color-text-dim);
      padding: 0.45rem 0.6rem 0.3rem;
    }

    .cmd-recent-row {
      display: flex;
      flex-wrap: wrap;
      gap: 0.35rem;
      padding: 0.15rem 0.6rem 0.45rem;
    }

    .cmd-recent-chip {
      padding: 0.2rem 0.55rem;
      border-radius: 9999px;
      border: 1px solid var(--color-border);
      background: var(--color-bg-sidebar);
      color: var(--color-text-muted);
      font-size: 0.74rem;
      cursor: pointer;
    }

    .cmd-recent-chip:hover {
      color: var(--color-text-main);
      border-color: var(--color-border-light);
    }

    .cmd-item {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
      padding: 0.55rem 0.65rem;
      border: 1px solid transparent;
      border-radius: 7px;
      background: transparent;
      color: var(--color-text-main);
      font-family: inherit;
      font-size: 0.84rem;
      text-align: left;
      cursor: pointer;
      transition:
        background-color 0.1s ease,
        border-color 0.1s ease;
    }

    .cmd-item.active {
      background: var(--color-bg-elevated);
      border-color: var(--color-border);
    }

    .cmd-item-left {
      display: flex;
      align-items: center;
      gap: 0.55rem;
      min-width: 0;
      overflow: hidden;
    }

    .cmd-item-name {
      font-weight: 550;
      color: var(--color-text-main);
      white-space: nowrap;
    }

    .cmd-item-selector {
      font-family: var(--font-family-mono);
      font-size: 0.7rem;
      color: var(--color-text-dim);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .cmd-item-desc {
      font-size: 0.76rem;
      color: var(--color-text-dim);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .cmd-item-cat {
      flex-shrink: 0;
      font-family: var(--font-family-mono);
      font-size: 0.68rem;
      color: var(--color-text-dim);
      background: var(--color-bg-sidebar);
      border: 1px solid var(--color-border);
      padding: 0.1rem 0.42rem;
      border-radius: 5px;
    }

    .cmd-item.active .cmd-item-cat {
      color: var(--brand-accent);
      border-color: color-mix(in srgb, var(--brand-accent) 30%, transparent);
      background: var(--brand-accent-soft);
    }

    .cmd-empty {
      padding: 2.25rem 1rem;
      text-align: center;
      color: var(--color-text-dim);
      font-size: 0.84rem;
    }

    .cmd-footer {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 0.5rem 0.9rem;
      border-top: 1px solid var(--color-border);
      background: var(--color-bg-sidebar);
      font-size: 0.72rem;
      color: var(--color-text-dim);
    }

    .cmd-footer-hint {
      display: inline-flex;
      align-items: center;
      gap: 0.3rem;
    }

    .cmd-footer kbd {
      font-family: var(--font-family-mono);
      font-size: 0.66rem;
      padding: 0.08rem 0.34rem;
      border-radius: 4px;
      border: 1px solid var(--color-border);
      background: var(--color-bg-card);
      color: var(--color-text-muted);
    }
  `,
})
export class CommandPalette {
  private readonly registry = inject(ComponentRegistry);
  private readonly router = inject(Router);
  private readonly paletteService = inject(CommandPaletteService);

  @ViewChild('searchInput') searchInput?: ElementRef<HTMLInputElement>;

  readonly isOpen = this.paletteService.isOpen;
  readonly query = signal('');
  readonly activeIndex = signal(0);
  readonly results = signal<SearchResult[]>([]);
  readonly recentSearches = signal<string[]>([]);
  protected readonly quickLinks = QUICK_LINKS;

  constructor() {
    effect(() => {
      if (this.isOpen()) {
        void this.registry.initialize();
        this.query.set('');
        this.activeIndex.set(0);
        this.results.set([]);
        this.recentSearches.set(this.registry.getRecentSearches());
        setTimeout(() => this.searchInput?.nativeElement?.focus(), 30);
      }
    });
  }

  open(): void {
    this.paletteService.open();
  }

  close(): void {
    this.paletteService.close();
  }

  onInput(value: string): void {
    this.query.set(value);
    this.activeIndex.set(0);
    if (!value.trim()) {
      this.results.set([]);
      return;
    }
    this.results.set(this.registry.searchWithScore({ query: value, limit: 14 }));
  }

  doSearch(value: string): void {
    this.onInput(value);
  }

  onKeydown(event: KeyboardEvent): void {
    const hasQuery = this.query().trim().length > 0;
    const count = hasQuery ? this.results().length : this.quickLinks.length;
    if (event.key === 'Escape') {
      event.preventDefault();
      this.close();
      return;
    }
    if (count === 0) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      this.activeIndex.set((this.activeIndex() + 1) % count);
      this.scrollActiveIntoView();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      this.activeIndex.set((this.activeIndex() - 1 + count) % count);
      this.scrollActiveIntoView();
    } else if (event.key === 'Enter') {
      event.preventDefault();
      if (hasQuery) {
        const hit = this.results()[this.activeIndex()];
        if (hit) this.selectResult(hit);
      } else {
        const link = this.quickLinks[this.activeIndex()];
        if (link) this.selectQuickLink(link);
      }
    }
  }

  selectResult(result: SearchResult): void {
    this.close();
    this.registry.addToFavorites(result.item.name);
    const target = this.registry.showcaseTarget(result.item);
    void this.router.navigate(
      target.commands,
      target.fragment ? { fragment: target.fragment } : undefined,
    );
  }

  selectQuickLink(link: QuickLink): void {
    this.close();
    void this.router.navigateByUrl(link.route);
  }

  displayName(name: string): string {
    return name
      .replace(/^Ngxsmk/, '')
      .replace(/Directive$|Component$/, '')
      .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
      .replace(/([A-Z])([A-Z][a-z])/g, '$1 $2');
  }

  categoryLabel(category: string): string {
    return category
      .split('-')
      .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
      .join(' ');
  }

  private scrollActiveIntoView(): void {
    setTimeout(() => {
      document.querySelector('.cmd-item.active')?.scrollIntoView({ block: 'nearest' });
    });
  }
}
