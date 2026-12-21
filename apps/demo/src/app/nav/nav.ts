import { NgxsmkLink } from '@ngxsmk/core/link';
import { NgxsmkBadge } from '@ngxsmk/core/badge';
import { NgxsmkButton } from '@ngxsmk/core/button';
import { NgxsmkKbd } from '@ngxsmk/core/kbd';
import { NgxsmkCode } from '@ngxsmk/core/code';
import {
  Component,
  inject,
  ElementRef,
  viewChild,
  signal,
  HostListener,
  ChangeDetectionStrategy,
} from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NgxsmkThemeModeService } from '@ngxsmk/theme/mode';
import { TranslatePipe } from '@ngx-translate/core';
import { LanguageSwitcher } from '../i18n/language-switcher.component';
import { NgxsmkToast } from '@ngxsmk/core/toast';
import { APP_VERSION } from '../core/version';
import { CommandPaletteService } from '../core/command-palette.service';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-nav',
  standalone: true,
  imports: [
    NgxsmkLink,
    NgxsmkBadge,
    NgxsmkButton,
    NgxsmkKbd,
    NgxsmkCode,
    RouterLink,
    RouterLinkActive,
    TranslatePipe,
    LanguageSwitcher,
  ],
  template: `
    <nav class="nav" [class.nav--scrolled]="isScrolled()">
      <div class="nav__inner">
        <div class="nav__left">
          <a ngxsmk-link class="nav__brand" routerLink="/">
            <span class="nav__logo-mark" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                stroke-width="2.4"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <polygon points="12 2 2 7 12 12 22 7 12 2" />
                <polyline points="2 17 12 22 22 17" />
                <polyline points="2 12 12 17 22 12" />
              </svg>
            </span>
            <span class="nav__brand-text">NGXSMK</span>
            <ngxsmk-badge variant="secondary" class="nav__version">v{{ version }}</ngxsmk-badge>
          </a>

          <div class="nav__links">
            <a
              ngxsmk-link
              class="nav__link"
              routerLink="/docs"
              routerLinkActive="nav__link--active"
            >
              {{ 'nav.docs' | translate }}
            </a>
            <a
              ngxsmk-link
              class="nav__link"
              routerLink="/showcase/explorer"
              routerLinkActive="nav__link--active"
            >
              {{ 'nav.components' | translate }}
            </a>
            <a
              ngxsmk-link
              class="nav__link"
              routerLink="/templates"
              routerLinkActive="nav__link--active"
            >
              Templates
            </a>
            <a
              ngxsmk-link
              class="nav__link"
              routerLink="/themes"
              routerLinkActive="nav__link--active"
            >
              {{ 'nav.themes' | translate }}
            </a>
            <a
              ngxsmk-link
              class="nav__link"
              routerLink="/playground/component"
              routerLinkActive="nav__link--active"
            >
              Playground
            </a>
            <a ngxsmk-link class="nav__link" routerLink="/api" routerLinkActive="nav__link--active"
              >API</a
            >
          </div>
        </div>

        <div class="nav__actions">
          <button
            ngxsmk-button
            variant="ghost"
            size="sm"
            class="nav__search"
            type="button"
            (click)="openSearch()"
            [attr.aria-label]="'nav.searchAria' | translate"
            title="Search components (⌘K)"
          >
            <svg
              class="nav__search-icon"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2.2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <span class="nav__search-text">{{ 'nav.search' | translate }}</span>
            <kbd ngxsmk-kbd class="nav__search-kbd">⌘K</kbd>
          </button>

          <button
            ngxsmk-button
            variant="ghost"
            size="sm"
            iconOnly
            class="nav__icon-btn"
            type="button"
            [attr.aria-label]="(theme.isDark() ? 'nav.lightMode' : 'nav.darkMode') | translate"
            (click)="theme.toggle()"
            [title]="(theme.isDark() ? 'nav.lightMode' : 'nav.darkMode') | translate"
          >
            @if (theme.isDark()) {
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <circle cx="12" cy="12" r="5" />
                <path
                  d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"
                />
              </svg>
            } @else {
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            }
          </button>

          <button
            ngxsmk-button
            variant="ghost"
            size="sm"
            class="nav__icon-btn nav__icon-btn--label"
            type="button"
            [attr.aria-label]="isRtl() ? 'Switch to LTR' : 'Switch to RTL'"
            (click)="toggleRtl()"
            [title]="isRtl() ? 'Switch to LTR layout' : 'Switch to RTL layout'"
          >
            <ngxsmk-badge variant="secondary" class="nav__dir-tag">{{
              isRtl() ? 'LTR' : 'RTL'
            }}</ngxsmk-badge>
          </button>

          <a
            ngxsmk-button
            variant="ghost"
            size="sm"
            iconOnly
            class="nav__icon-btn"
            href="https://github.com/NGXSMK/ngxsmk-ui-kit"
            target="_blank"
            rel="noopener"
            [attr.aria-label]="'nav.github' | translate"
            title="GitHub Repository"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path
                d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"
              />
            </svg>
          </a>

          <app-language-switcher />

          <a ngxsmk-button variant="primary" routerLink="/docs" class="nav__cta">
            <span>Get started</span>
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </a>

          <button
            ngxsmk-button
            variant="ghost"
            size="sm"
            iconOnly
            #menuButton
            class="nav__menu-btn"
            type="button"
            [attr.aria-expanded]="menu.open"
            [attr.aria-label]="'nav.toggleMenu' | translate"
            (click)="menu.showModal()"
          >
            @if (menu.open) {
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.2"
                stroke-linecap="round"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            } @else {
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.2"
                stroke-linecap="round"
              >
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            }
          </button>
        </div>
      </div>
    </nav>

    <dialog
      #menu
      class="nav__mobile"
      aria-label="Mobile navigation"
      (close)="onMenuClose(menuButton)"
    >
      <div class="nav__mobile-content">
        <div class="nav__mobile-header">
          <span class="nav__mobile-title">Navigation</span>
          <button
            ngxsmk-button
            variant="ghost"
            size="sm"
            iconOnly
            class="nav__mobile-close"
            type="button"
            (click)="menu.close()"
            aria-label="Close menu"
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2.4"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <button
          ngxsmk-button
          variant="ghost"
          size="sm"
          class="nav__mobile-search"
          type="button"
          (click)="menu.close(); openSearch()"
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.2"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
          <span>{{ 'nav.search' | translate }}</span>
          <kbd ngxsmk-kbd>⌘K</kbd>
        </button>

        <div class="nav__mobile-links">
          <a
            ngxsmk-link
            [external]="true"
            class="nav__mobile-link"
            href="https://github.com/NGXSMK/ngxsmk-ui-kit"
            >GitHub <span aria-hidden="true">&nearr;</span></a
          >
          <a ngxsmk-link class="nav__mobile-link" routerLink="/docs" (click)="menu.close()">
            <span>{{ 'nav.docs' | translate }}</span>
            <span class="nav__mobile-arrow">→</span>
          </a>
          <a
            ngxsmk-link
            class="nav__mobile-link"
            routerLink="/showcase/explorer"
            (click)="menu.close()"
          >
            <span>{{ 'nav.components' | translate }}</span>
            <ngxsmk-badge variant="secondary" class="nav__mobile-badge">260+</ngxsmk-badge>
          </a>
          <a ngxsmk-link class="nav__mobile-link" routerLink="/api" (click)="menu.close()">
            <span>API Reference</span>
            <span class="nav__mobile-arrow">→</span>
          </a>
          <a ngxsmk-link class="nav__mobile-link" routerLink="/templates" (click)="menu.close()">
            <span>Templates</span>
            <span class="nav__mobile-arrow">→</span>
          </a>
          <a ngxsmk-link class="nav__mobile-link" routerLink="/themes" (click)="menu.close()">
            <span>{{ 'nav.themes' | translate }}</span>
            <span class="nav__mobile-arrow">→</span>
          </a>
          <a
            ngxsmk-link
            class="nav__mobile-link"
            routerLink="/playground/component"
            (click)="menu.close()"
          >
            <span>Playground</span>
            <ngxsmk-badge variant="success" class="nav__mobile-badge nav__mobile-badge--live"
              >Live</ngxsmk-badge
            >
          </a>
        </div>

        <div class="nav__mobile-footer">
          <button
            ngxsmk-button
            variant="ghost"
            size="sm"
            type="button"
            class="nav__mobile-install"
            (click)="copyInstallCommand()"
          >
            <code ngxsmk-code>npm i &#64;ngxsmk/core &#64;ngxsmk/theme</code>
            <span>{{ hasCopiedInstall() ? 'Copied ✓' : 'Copy' }}</span>
          </button>

          <div class="nav__mobile-controls">
            <button
              ngxsmk-button
              variant="ghost"
              size="sm"
              class="nav__mobile-ctrl"
              type="button"
              (click)="theme.toggle()"
            >
              {{ theme.isDark() ? 'Light mode' : 'Dark mode' }}
            </button>
            <button
              ngxsmk-button
              variant="ghost"
              size="sm"
              class="nav__mobile-ctrl"
              type="button"
              (click)="toggleRtl()"
            >
              Dir: {{ isRtl() ? 'RTL' : 'LTR' }}
            </button>
          </div>
        </div>
      </div>
    </dialog>
  `,
  styles: `
    :host {
      display: contents;
    }
    .nav {
      position: sticky;
      top: 0;
      z-index: var(--ngxsmk-z-sticky, 1000);
      width: 100%;
      height: var(--header-height, 56px);
      border-bottom: 1px solid var(--color-border);
      background: var(--color-bg-header);
      backdrop-filter: blur(12px) saturate(160%);
      -webkit-backdrop-filter: blur(12px) saturate(160%);
      transition: background-color 0.15s ease;
    }

    .nav--scrolled {
      background: color-mix(in srgb, var(--color-bg-page) 94%, transparent);
    }

    .nav__inner {
      max-width: var(--max-content-width, 1200px);
      margin: 0 auto;
      height: 100%;
      padding: 0 1.25rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
    }

    .nav__left {
      display: flex;
      align-items: center;
      gap: 1.5rem;
      min-width: 0;
    }

    .nav__brand {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      text-decoration: none;
      color: var(--color-text-main);
      flex-shrink: 0;
    }

    .nav__logo-mark {
      width: 32px;
      height: 32px;
      border-radius: var(--radius-md);
      background: var(--brand-accent);
      color: var(--color-bg-page);
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    .nav__brand-text {
      font-family: var(--font-family-display);
      font-weight: 700;
      font-size: 1rem;
      letter-spacing: -0.03em;
    }

    .nav__version {
      font-family: var(--font-family-mono);
      font-size: 0.66rem;
      padding: 0.08rem 0.36rem;
      border-radius: 5px;
      border: 1px solid var(--color-border);
      background: var(--color-bg-sidebar);
      color: var(--color-text-dim);
    }

    .nav__links {
      display: flex;
      align-items: center;
      gap: 0.15rem;
    }

    .nav__link {
      padding: 0.34rem 0.62rem;
      border-radius: 6px;
      text-decoration: none;
      font-size: 0.82rem;
      font-weight: 500;
      color: var(--color-text-muted);
      transition:
        color 0.14s ease,
        background-color 0.14s ease;
    }

    .nav__link:hover {
      color: var(--color-text-main);
      background: var(--color-bg-elevated);
    }

    .nav__link--active {
      color: var(--brand-accent);
      background: var(--brand-accent-soft);
      font-weight: 600;
    }

    .nav__actions {
      display: flex;
      align-items: center;
      gap: 0.35rem;
      flex-shrink: 0;
    }

    .nav__search {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      height: 30px;
      padding: 0 0.55rem;
      border-radius: 7px;
      border: 1px solid var(--color-border);
      background: var(--color-bg-sidebar);
      color: var(--color-text-muted);
      font-family: inherit;
      font-size: 0.78rem;
      cursor: pointer;
      transition:
        border-color 0.14s ease,
        color 0.14s ease,
        background-color 0.14s ease;
    }

    .nav__search:hover {
      border-color: var(--color-border-light);
      color: var(--color-text-main);
      background: var(--color-bg-card);
    }

    .nav__search-text {
      padding-right: 0.65rem;
    }

    .nav__search-kbd {
      font-family: var(--font-family-mono);
      font-size: 0.66rem;
      padding: 0.05rem 0.32rem;
      border-radius: 4px;
      border: 1px solid var(--color-border);
      background: var(--color-bg-card);
      color: var(--color-text-dim);
    }

    .nav__icon-btn {
      width: 30px;
      height: 30px;
      border-radius: 7px;
      border: 1px solid transparent;
      background: transparent;
      color: var(--color-text-muted);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      text-decoration: none;
      transition:
        color 0.14s ease,
        background-color 0.14s ease,
        border-color 0.14s ease;
    }

    .nav__icon-btn:hover {
      color: var(--color-text-main);
      background: var(--color-bg-elevated);
      border-color: var(--color-border);
    }

    .nav__icon-btn--label {
      width: auto;
      padding: 0 0.45rem;
    }

    .nav__dir-tag {
      font-family: var(--font-family-mono);
      font-size: 0.68rem;
      font-weight: 600;
    }

    .nav__cta {
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
      height: 30px;
      padding: 0 0.7rem;
      border-radius: 7px;
      background: var(--brand-primary);
      color: var(--brand-on-primary);
      text-decoration: none;
      font-size: 0.78rem;
      font-weight: 550;
      margin-left: 0.15rem;
      transition: background-color 0.14s ease;
    }

    .nav__cta:hover {
      background: var(--brand-primary-light);
    }

    .nav__menu-btn {
      display: none;
      width: 34px;
      height: 34px;
      border-radius: 7px;
      border: 1px solid var(--color-border);
      background: var(--color-bg-card);
      color: var(--color-text-main);
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }

    .nav__mobile::backdrop {
      background: var(--ngxsmk-color-backdrop);
      backdrop-filter: blur(4px);
    }

    .nav__mobile {
      position: fixed;
      margin: 0;
      margin-inline-start: auto;
      width: min(340px, 92vw);
      max-width: 100%;
      height: 100dvh;
      max-height: 100dvh;
      padding: 0;
      border: none;
      color: var(--color-text-main);
      background: var(--color-bg-page);
    }

    .nav__mobile-content {
      padding: 1rem;
      display: flex;
      flex-direction: column;
      gap: 0.9rem;
      min-height: 100%;
    }

    .nav__mobile-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-bottom: 0.75rem;
      border-bottom: 1px solid var(--color-border);
    }

    .nav__mobile-title {
      font-size: 0.85rem;
      font-weight: 600;
      color: var(--color-text-main);
    }

    .nav__mobile-close {
      width: 30px;
      height: 30px;
      border-radius: 6px;
      border: 1px solid var(--color-border);
      background: var(--color-bg-card);
      color: var(--color-text-main);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }

    .nav__mobile-search {
      display: flex;
      align-items: center;
      gap: 0.55rem;
      width: 100%;
      padding: 0.55rem 0.75rem;
      border-radius: 8px;
      border: 1px solid var(--color-border);
      background: var(--color-bg-sidebar);
      color: var(--color-text-muted);
      font-family: inherit;
      font-size: 0.84rem;
      cursor: pointer;
    }

    .nav__mobile-search kbd {
      margin-left: auto;
      font-family: var(--font-family-mono);
      font-size: 0.68rem;
      padding: 0.08rem 0.35rem;
      border-radius: 4px;
      border: 1px solid var(--color-border);
      background: var(--color-bg-card);
    }

    .nav__mobile-links {
      display: flex;
      flex-direction: column;
      gap: 0.2rem;
    }

    .nav__mobile-link {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0.6rem 0.7rem;
      border-radius: 7px;
      text-decoration: none;
      font-size: 0.88rem;
      font-weight: 500;
      color: var(--color-text-main);
    }

    .nav__mobile-link:hover {
      background: var(--color-bg-elevated);
    }

    .nav__mobile-arrow {
      color: var(--color-text-dim);
    }

    .nav__mobile-badge {
      font-family: var(--font-family-mono);
      font-size: 0.68rem;
      padding: 0.1rem 0.42rem;
      border-radius: 9999px;
      border: 1px solid var(--color-border);
      color: var(--color-text-dim);
    }

    .nav__mobile-badge--live {
      border-color: color-mix(in srgb, var(--brand-accent) 35%, transparent);
      background: var(--brand-accent-soft);
      color: var(--brand-accent);
    }

    .nav__mobile-footer {
      margin-top: auto;
      padding-top: 0.9rem;
      border-top: 1px solid var(--color-border);
      display: flex;
      flex-direction: column;
      gap: 0.6rem;
    }

    .nav__mobile-install {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0.5rem 0.7rem;
      border-radius: 7px;
      border: 1px solid var(--color-border);
      background: var(--color-bg-sidebar);
      color: var(--color-text-main);
      font-size: 0.76rem;
      cursor: pointer;
    }

    .nav__mobile-install code {
      font-family: var(--font-family-mono);
      overflow-wrap: anywhere;
      text-align: start;
    }

    .nav__mobile-controls {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 0.5rem;
    }

    .nav__mobile-ctrl {
      padding: 0.48rem 0.6rem;
      border-radius: 7px;
      border: 1px solid var(--color-border);
      background: var(--color-bg-card);
      color: var(--color-text-main);
      font-size: 0.78rem;
      font-weight: 500;
      cursor: pointer;
    }

    @media (max-width: 1180px) {
      .nav__links,
      .nav__cta {
        display: none;
      }
      .nav__menu-btn {
        display: inline-flex;
      }
    }

    @media (max-width: 420px) {
      .nav__inner {
        padding-inline: var(--ngxsmk-space-3);
        gap: var(--ngxsmk-space-2);
      }
      .nav__actions a.nav__icon-btn {
        display: none;
      }
      .nav__actions {
        gap: var(--ngxsmk-space-1);
      }
    }

    @media (max-width: 640px) {
      .nav__search-text,
      .nav__search-kbd,
      .nav__icon-btn--label {
        display: none;
      }
      .nav__search {
        padding: 0 0.45rem;
      }
      .nav__version {
        display: none;
      }
    }
  `,
})
export class AppNav {
  protected readonly version = APP_VERSION;
  protected readonly theme = inject(NgxsmkThemeModeService);
  private readonly paletteService = inject(CommandPaletteService);

  private readonly menu = viewChild.required<ElementRef<HTMLDialogElement>>('menu');
  private readonly toast = inject(NgxsmkToast);
  protected readonly isScrolled = signal(false);
  protected readonly isRtl = signal(false);
  protected readonly hasCopiedInstall = signal(false);

  constructor() {
    if (typeof document !== 'undefined') {
      this.isRtl.set(document.documentElement.getAttribute('dir') === 'rtl');
    }
  }

  @HostListener('document:click', ['$event'])
  protected closeBackdrop(event: MouseEvent): void {
    const menu = this.menu().nativeElement;
    if (event.target === menu) menu.close();
  }

  protected onMenuClose(button: HTMLButtonElement): void {
    if (document.activeElement === document.body) button.focus();
  }

  @HostListener('window:resize')
  protected closeDesktopMenu(): void {
    if (window.innerWidth > 1180) this.menu().nativeElement.close();
  }

  @HostListener('window:scroll')
  protected onWindowScroll(): void {
    if (typeof window !== 'undefined') {
      this.isScrolled.set(window.scrollY > 10);
    }
  }

  protected openSearch(): void {
    this.paletteService.open();
  }

  protected async copyInstallCommand(): Promise<void> {
    try {
      await navigator.clipboard.writeText('npm i @ngxsmk/core @ngxsmk/theme');
      this.hasCopiedInstall.set(true);
      setTimeout(() => this.hasCopiedInstall.set(false), 1800);
    } catch {
      this.toast.error('Clipboard unavailable');
    }
  }

  protected toggleRtl(): void {
    this.isRtl.update((v) => !v);
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('dir', this.isRtl() ? 'rtl' : 'ltr');
    }
  }
}
