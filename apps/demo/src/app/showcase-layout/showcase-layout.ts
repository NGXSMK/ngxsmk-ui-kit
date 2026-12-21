import { NgxsmkEmptyState } from '@ngxsmk/core/empty-state';
import { NgxsmkButton } from '@ngxsmk/core/button';
import { NgxsmkBadge } from '@ngxsmk/core/badge';
import { NgxsmkInputDirective } from '@ngxsmk/core/input';
import { NgxsmkKbd } from '@ngxsmk/core/kbd';
import { NgxsmkLink } from '@ngxsmk/core/link';
import { NgxsmkFlex } from '@ngxsmk/core/flex';
import {
  Component,
  signal,
  computed,
  ElementRef,
  ViewChild,
  inject,
  viewChild,
  HostListener,
  ChangeDetectionStrategy,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { RouterOutlet, RouterLink, RouterLinkActive, Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { TranslatePipe } from '@ngx-translate/core';
import { AppNav } from '../nav/nav';
import { APP_VERSION } from '../core/version';
import {
  SHOWCASE_GROUPS,
  toShowcaseSlug,
  type ShowcaseCategoryGroup,
} from '../core/showcase-catalog';

type CategoryGroup = ShowcaseCategoryGroup;

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'showcase-layout',
  standalone: true,
  imports: [
    NgxsmkEmptyState,
    NgxsmkButton,
    NgxsmkBadge,
    NgxsmkInputDirective,
    NgxsmkKbd,
    NgxsmkLink,
    NgxsmkFlex,
    FormsModule,
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    AppNav,
    TranslatePipe,
  ],
  template: `
    <app-nav />
    <div class="sc-layout">
      <aside id="showcase-categories" class="sc-sidebar" [class.sc-sidebar--open]="mobileOpen()">
        <!-- Mobile Drawer Close Button -->
        <button
          ngxsmk-button
          variant="ghost"
          size="sm"
          iconOnly
          class="sc-sidebar__close-btn"
          type="button"
          (click)="closeCategories()"
          aria-label="Close sidebar"
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.5"
            stroke-linecap="round"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <!-- Compact Editorial Sidebar Header -->
        <div class="sc-sidebar__header">
          <span class="sc-sidebar__brand-name">Components</span>
          <ngxsmk-badge variant="secondary" class="sc-version-pill">v{{ version }}</ngxsmk-badge>
        </div>

        <!-- Search Bar with Pill Style, Clear Button & ⌘K Shortcut -->
        <div class="sc-sidebar__search-section">
          <div
            class="sc-sidebar__search-box"
            [class.sc-sidebar__search-box--focused]="isSearchFocused()"
          >
            <svg
              class="sc-sidebar__search-icon"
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
            <input
              ngxsmkInput
              #searchInput
              [attr.aria-label]="'showcase.searchPlaceholder' | translate"
              class="sc-sidebar__search-input"
              type="search"
              [attr.placeholder]="'showcase.searchPlaceholder' | translate"
              [ngModel]="searchQuery()"
              (ngModelChange)="searchQuery.set($event)"
              (focus)="isSearchFocused.set(true)"
              (blur)="isSearchFocused.set(false)"
              (keydown.escape)="clearSearch()"
            />
            @if (searchQuery().trim()) {
              <button
                ngxsmk-button
                variant="ghost"
                size="sm"
                iconOnly
                class="sc-sidebar__search-clear"
                type="button"
                (click)="clearSearch()"
                title="Clear search"
                aria-label="Clear search query"
              >
                <svg
                  width="11"
                  height="11"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.5"
                  stroke-linecap="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            } @else {
              <kbd ngxsmk-kbd class="sc-sidebar__search-kbd">/</kbd>
            }
          </div>

          @if (searchQuery().trim()) {
            <div class="sc-search-feedback">
              <span class="sc-search-count">
                {{ totalMatches() }} {{ totalMatches() === 1 ? 'match' : 'matches' }}
              </span>
              <button
                ngxsmk-button
                variant="ghost"
                size="sm"
                class="sc-search-reset-btn"
                type="button"
                (click)="clearSearch()"
              >
                Clear filter
              </button>
            </div>
          }
        </div>

        <!-- Quick Jump Workflow Cards -->
        <div class="sc-quick-links">
          <a
            ngxsmk-link
            class="sc-quick-link"
            routerLink="/showcase/explorer"
            routerLinkActive="sc-quick-link--active"
            (click)="mobileOpen.set(false)"
          >
            <span class="sc-quick-icon">
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <rect x="3" y="3" width="7" height="7" rx="1.5" />
                <rect x="14" y="3" width="7" height="7" rx="1.5" />
                <rect x="14" y="14" width="7" height="7" rx="1.5" />
                <rect x="3" y="14" width="7" height="7" rx="1.5" />
              </svg>
            </span>
            <span class="sc-quick-title">{{ 'showcase.componentExplorer' | translate }}</span>
          </a>

          <a
            ngxsmk-link
            class="sc-quick-link"
            routerLink="/playground/component"
            routerLinkActive="sc-quick-link--active"
            (click)="mobileOpen.set(false)"
          >
            <span class="sc-quick-icon sc-quick-icon--workbench">
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <line x1="4" y1="21" x2="4" y2="14" />
                <line x1="4" y1="10" x2="4" y2="3" />
                <line x1="12" y1="21" x2="12" y2="12" />
                <line x1="12" y1="8" x2="12" y2="3" />
                <line x1="20" y1="21" x2="20" y2="16" />
                <line x1="20" y1="12" x2="20" y2="3" />
                <line x1="1" y1="14" x2="7" y2="14" />
                <line x1="9" y1="8" x2="15" y2="8" />
                <line x1="17" y1="16" x2="23" y2="16" />
              </svg>
            </span>
            <span class="sc-quick-title">Interactive Workbench</span>
            <ngxsmk-badge variant="success" class="sc-quick-badge sc-quick-badge--live">
              <span class="live-pulse"></span>
              Live
            </ngxsmk-badge>
          </a>
        </div>

        <!-- Section Header with Expand/Collapse All toggle -->
        <ngxsmk-flex
          class="sc-section-divider"
          align="center"
          justify="between"
          gap="var(--ngxsmk-space-1)"
        >
          <span class="sc-section-title">CATEGORIES & COMPONENTS</span>
          <button
            ngxsmk-button
            variant="ghost"
            size="sm"
            class="sc-collapse-all-btn"
            type="button"
            (click)="toggleAllGroups()"
            [title]="
              expandedGroups().size > 0 ? 'Collapse all categories' : 'Expand all categories'
            "
          >
            {{ expandedGroups().size > 0 ? 'Collapse' : 'Expand' }}
          </button>
        </ngxsmk-flex>

        <!-- Scrollable Navigation Tree -->
        <div class="sc-sidebar__nav" #navContainer>
          @if (filteredGroups().length === 0) {
            <ngxsmk-empty-state
              class="sc-empty-state"
              title="No components found"
              description="Try searching for button, chart, input, or table"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
                <line x1="8" y1="11" x2="14" y2="11" />
              </svg>
              <button
                ngxsmk-button
                variant="ghost"
                size="sm"
                class="sc-empty-action"
                type="button"
                (click)="clearSearch()"
              >
                Reset filter
              </button></ngxsmk-empty-state
            >
          }

          @for (group of filteredGroups(); track group.label) {
            <div
              class="sc-sidebar__group"
              [class.sc-sidebar__group--expanded]="isGroupExpanded(group.label)"
            >
              <div
                class="sc-sidebar__group-header-wrap"
                [class.sc-sidebar__group-header-wrap--active]="isGroupRouteActive(group)"
              >
                <button
                  ngxsmk-button
                  variant="ghost"
                  size="sm"
                  class="sc-sidebar__group-header"
                  type="button"
                  (click)="toggleGroup(group.label)"
                  [attr.aria-expanded]="isGroupExpanded(group.label)"
                >
                  <span class="sc-sidebar__group-icon" [innerHTML]="group.icon"></span>
                  <span class="sc-sidebar__group-name">{{
                    groupLabelKey(group.label) | translate
                  }}</span>
                  <span class="sc-sidebar__group-count">{{ groupItemCount(group) }}</span>
                  <svg
                    class="sc-sidebar__group-chevron"
                    [class.sc-sidebar__group-chevron--open]="isGroupExpanded(group.label)"
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>
              </div>

              @if (isGroupExpanded(group.label)) {
                <div class="sc-sidebar__group-items">
                  @for (cat of group.categories; track cat.path) {
                    <!-- Category Overview Link -->
                    <a
                      ngxsmk-link
                      class="sc-sidebar__overview-link"
                      [routerLink]="['/showcase', cat.path]"
                      [class.sc-sidebar__overview-link--active]="isCategoryActive(cat.path)"
                      (click)="navigateToCategory(cat.path)"
                    >
                      <span class="sc-overview-dot"></span>
                      <span class="sc-overview-text">Overview & Playground</span>
                    </a>

                    <!-- Component Item Links -->
                    @for (item of cat.items; track item) {
                      <a
                        ngxsmk-link
                        class="sc-sidebar__item-link"
                        [routerLink]="['/showcase', cat.path]"
                        [fragment]="toSlug(item)"
                        [class.sc-sidebar__item-link--active]="isItemActive(cat.path, item)"
                        (click)="scrollToComponent(cat.path, item, $event)"
                      >
                        <span class="sc-item-indicator"></span>
                        <span class="sc-item-title">{{ item }}</span>
                      </a>
                    }
                  }
                </div>
              }
            </div>
          }
        </div>

        <!-- Sidebar Footer Dock -->
        <div class="sc-sidebar__footer">
          <div class="sc-dock-grid">
            <a
              ngxsmk-link
              class="sc-dock-item"
              routerLink="/docs"
              (click)="mobileOpen.set(false)"
              title="Documentation"
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
              </svg>
              <span>Docs</span>
            </a>
            <a
              ngxsmk-link
              class="sc-dock-item"
              routerLink="/themes"
              (click)="mobileOpen.set(false)"
              title="Theme Generator"
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <circle cx="12" cy="12" r="10" />
                <circle cx="12" cy="12" r="4" />
                <line x1="4.93" y1="4.93" x2="9.17" y2="9.17" />
                <line x1="14.83" y1="14.83" x2="19.07" y2="19.07" />
                <line x1="14.83" y1="9.17" x2="19.07" y2="4.93" />
                <line x1="4.93" y1="19.07" x2="9.17" y2="14.83" />
              </svg>
              <span>Themes</span>
            </a>
            <a
              ngxsmk-link
              class="sc-dock-item"
              routerLink="/templates"
              (click)="mobileOpen.set(false)"
              title="Full Page Templates"
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <path d="M3 9h18" />
                <path d="M9 21V9" />
              </svg>
              <span>Templates</span>
            </a>
            <a
              ngxsmk-link
              [external]="true"
              class="sc-dock-item"
              href="https://github.com/NGXSMK/ngxsmk-ui-kit"
              title="GitHub Repository"
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path
                  d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"
                />
              </svg>
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </aside>

      @if (mobileOpen()) {
        <!-- eslint-disable-next-line @angular-eslint/template/click-events-have-key-events, @angular-eslint/template/interactive-supports-focus -->
        <div class="sc-backdrop" (click)="mobileOpen.set(false)"></div>
      }

      <main id="main-content" #contentEl class="sc-content" tabindex="-1">
        <button
          ngxsmk-button
          variant="ghost"
          size="sm"
          #menuTrigger
          class="sc-menu-btn"
          aria-controls="showcase-categories"
          [attr.aria-expanded]="mobileOpen()"
          type="button"
          (click)="openCategories()"
          [attr.aria-label]="'showcase.openCategories' | translate"
        >
          <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
          >
            <path d="M3 6h18M3 12h18M3 18h18" />
          </svg>
          <span>{{ 'showcase.categories' | translate }}</span>
        </button>
        <router-outlet />
      </main>
    </div>
  `,
  styles: `
    .sc-layout {
      display: grid;
      grid-template-columns: 260px minmax(0, 1fr);
      min-height: calc(100vh - var(--header-height, 56px));
      background: var(--color-bg-page);
    }

    .sc-sidebar {
      position: sticky;
      top: var(--header-height, 56px);
      height: calc(100dvh - var(--header-height, 56px));
      background: var(--color-bg-sidebar);
      border-right: 1px solid var(--color-border);
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }

    .sc-sidebar__close-btn {
      display: none;
      position: absolute;
      top: 0.75rem;
      right: 0.75rem;
      width: 30px;
      height: 30px;
      border-radius: 6px;
      border: 1px solid var(--color-border);
      background: var(--color-bg-card);
      color: var(--color-text-main);
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }

    .sc-sidebar__header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0.85rem 1rem 0.65rem;
    }

    .sc-sidebar__brand-name {
      font-size: 0.82rem;
      font-weight: 600;
      letter-spacing: -0.015em;
      color: var(--color-text-main);
    }

    .sc-version-pill {
      font-family: var(--font-family-mono);
      font-size: 0.68rem;
      color: var(--color-text-dim);
      padding: 0.1rem 0.42rem;
      border-radius: 9999px;
      border: 1px solid var(--color-border);
      background: var(--color-bg-card);
    }

    .sc-sidebar__search-section {
      padding: 0 0.85rem 0.75rem;
      border-bottom: 1px solid var(--color-border);
    }

    .sc-sidebar__search-box {
      display: flex;
      align-items: center;
      gap: 0.45rem;
      height: 32px;
      padding: 0 0.55rem;
      border-radius: 7px;
      border: 1px solid var(--color-border);
      background: var(--color-bg-card);
      transition:
        border-color 0.14s ease,
        box-shadow 0.14s ease;
    }

    .sc-sidebar__search-box--focused {
      border-color: var(--color-text-main);
      box-shadow: 0 0 0 2px color-mix(in srgb, var(--color-text-main) 10%, transparent);
    }

    .sc-sidebar__search-icon {
      color: var(--color-text-dim);
      flex-shrink: 0;
    }

    .sc-sidebar__search-input {
      flex: 1;
      min-width: 0;
      border: none !important;
      background: transparent !important;
      padding: 0 !important;
      box-shadow: none !important;
      font-size: 0.8rem;
      color: var(--color-text-main);
    }

    .sc-sidebar__search-clear {
      width: 20px;
      height: 20px;
      border-radius: 4px;
      border: none;
      background: var(--color-bg-elevated);
      color: var(--color-text-muted);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }

    .sc-sidebar__search-kbd {
      font-family: var(--font-family-mono);
      font-size: 0.68rem;
      padding: 0.05rem 0.32rem;
      border-radius: 4px;
      border: 1px solid var(--color-border);
      background: var(--color-bg-sidebar);
      color: var(--color-text-dim);
    }

    .sc-search-feedback {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-top: 0.45rem;
      font-size: 0.72rem;
      color: var(--color-text-dim);
    }

    .sc-search-reset-btn {
      border: none;
      background: transparent;
      color: var(--brand-accent);
      font-size: 0.72rem;
      font-weight: 550;
      cursor: pointer;
      padding: 0;
    }

    .sc-quick-links {
      display: flex;
      flex-direction: column;
      gap: 0.2rem;
      padding: 0.65rem 0.65rem;
      border-bottom: 1px solid var(--color-border);
    }

    .sc-quick-link {
      display: flex;
      align-items: center;
      gap: 0.55rem;
      padding: 0.42rem 0.55rem;
      border-radius: 6px;
      color: var(--color-text-muted);
      text-decoration: none;
      font-size: 0.8rem;
      font-weight: 500;
      transition:
        background-color 0.12s ease,
        color 0.12s ease;
    }

    .sc-quick-link:hover {
      background: var(--color-bg-elevated);
      color: var(--color-text-main);
    }

    .sc-quick-link--active {
      background: var(--brand-accent-soft);
      color: var(--brand-accent);
      font-weight: 600;
    }

    .sc-quick-icon {
      display: inline-flex;
      color: var(--color-text-dim);
    }

    .sc-quick-title {
      flex: 1;
      min-width: 0;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .sc-quick-badge {
      font-family: var(--font-family-mono);
      font-size: 0.66rem;
      padding: 0.08rem 0.38rem;
      border-radius: 9999px;
      border: 1px solid var(--color-border);
      color: var(--color-text-dim);
      display: inline-flex;
      align-items: center;
      gap: 0.3rem;
    }

    .sc-quick-badge--live {
      border-color: color-mix(in srgb, var(--brand-accent) 35%, transparent);
      background: var(--brand-accent-soft);
      color: var(--brand-accent);
    }

    .live-pulse {
      width: 5px;
      height: 5px;
      border-radius: 50%;
      background: var(--brand-accent);
    }

    .sc-section-divider {
      padding: 0.65rem 1rem 0.35rem;
    }

    .sc-section-title {
      font-family: var(--font-family-mono);
      font-size: 0.64rem;
      font-weight: 600;
      letter-spacing: 0.08em;
      color: var(--color-text-dim);
    }

    .sc-collapse-all-btn {
      border: none;
      background: transparent;
      color: var(--color-text-dim);
      font-size: 0.7rem;
      cursor: pointer;
      padding: 0.1rem 0.25rem;
      border-radius: 4px;
    }

    .sc-collapse-all-btn:hover {
      color: var(--color-text-main);
      background: var(--color-bg-elevated);
    }

    .sc-sidebar__nav {
      flex: 1;
      min-height: 0;
      overflow-y: auto;
      overscroll-behavior-y: contain;
      padding: 0.25rem 0.65rem 1rem;
    }

    .sc-empty-state {
      padding: 2rem 0.75rem;
      text-align: center;
      color: var(--color-text-dim);
      font-size: 0.8rem;
    }

    .sc-empty-action {
      padding: 0.35rem 0.7rem;
      border-radius: 6px;
      border: 1px solid var(--color-border);
      background: var(--color-bg-card);
      color: var(--color-text-main);
      font-size: 0.75rem;
      cursor: pointer;
    }

    .sc-sidebar__group {
      margin-bottom: 0.2rem;
    }

    .sc-sidebar__group-header {
      width: 100%;
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.42rem 0.55rem;
      border-radius: 6px;
      border: none;
      background: transparent;
      color: var(--color-text-main);
      font-family: inherit;
      font-size: 0.8rem;
      font-weight: 550;
      cursor: pointer;
      text-align: left;
      transition: background-color 0.12s ease;
    }

    .sc-sidebar__group-header:hover {
      background: var(--color-bg-elevated);
    }

    .sc-sidebar__group-header-wrap--active .sc-sidebar__group-header {
      color: var(--color-text-main);
      font-weight: 600;
    }

    .sc-sidebar__group-icon {
      display: inline-flex;
      align-items: center;
      color: var(--color-text-dim);
      flex-shrink: 0;
    }

    .sc-sidebar__group-name {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .sc-sidebar__group-count {
      font-family: var(--font-family-mono);
      font-size: 0.68rem;
      color: var(--color-text-dim);
    }

    .sc-sidebar__group-chevron {
      color: var(--color-text-dim);
      transition: transform 0.16s ease;
      flex-shrink: 0;
    }

    .sc-sidebar__group-chevron--open {
      transform: rotate(180deg);
    }

    .sc-sidebar__group-items {
      margin: 0.15rem 0 0.45rem 0.9rem;
      padding-left: 0.6rem;
      border-left: 1px solid var(--color-border);
      display: flex;
      flex-direction: column;
      gap: 0.08rem;
    }

    .sc-sidebar__overview-link,
    .sc-sidebar__item-link {
      position: relative;
      display: flex;
      align-items: center;
      gap: 0.45rem;
      padding: 0.34rem 0.55rem;
      border-radius: 6px;
      font-size: 0.78rem;
      color: var(--color-text-muted);
      text-decoration: none;
      transition:
        color 0.12s ease,
        background-color 0.12s ease;
    }

    .sc-sidebar__overview-link:hover,
    .sc-sidebar__item-link:hover {
      color: var(--color-text-main);
      background: var(--color-bg-elevated);
    }

    .sc-sidebar__overview-link--active,
    .sc-sidebar__item-link--active {
      color: var(--brand-accent);
      background: var(--brand-accent-soft);
      font-weight: 550;
    }

    .sc-sidebar__overview-link--active::before,
    .sc-sidebar__item-link--active::before {
      content: '';
      position: absolute;
      left: -0.65rem;
      top: 0.35rem;
      bottom: 0.35rem;
      width: 2px;
      border-radius: 2px;
      background: var(--brand-accent);
    }

    .sc-overview-dot {
      width: 5px;
      height: 5px;
      border-radius: 50%;
      background: var(--brand-accent);
      flex-shrink: 0;
    }

    .sc-item-indicator {
      display: none;
    }

    .sc-item-title {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .sc-sidebar__footer {
      border-top: 1px solid var(--color-border);
      padding: 0.5rem 0.65rem;
      background: var(--color-bg-sidebar);
    }

    .sc-dock-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 0.25rem;
    }

    .sc-dock-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.2rem;
      padding: 0.38rem 0.2rem;
      border-radius: 6px;
      color: var(--color-text-dim);
      text-decoration: none;
      font-size: 0.66rem;
      font-weight: 500;
      transition:
        background-color 0.12s ease,
        color 0.12s ease;
    }

    .sc-dock-item:hover {
      background: var(--color-bg-elevated);
      color: var(--color-text-main);
    }

    .sc-content {
      min-width: 0;
      max-width: 1200px;
      width: 100%;
      margin: 0 auto;
      padding: 2rem clamp(1rem, 3vw, 2.5rem) 4rem;
      outline: none;
    }

    .sc-menu-btn {
      display: none;
      align-items: center;
      gap: 0.5rem;
      margin-bottom: 1.25rem;
      padding: 0.45rem 0.75rem;
      border-radius: 7px;
      border: 1px solid var(--color-border);
      background: var(--color-bg-card);
      color: var(--color-text-main);
      font-size: 0.82rem;
      font-weight: 550;
      cursor: pointer;
    }

    .sc-backdrop {
      display: none;
    }

    @media (max-width: 960px) {
      .sc-layout {
        grid-template-columns: minmax(0, 1fr);
      }
      .sc-menu-btn {
        display: inline-flex;
      }
      .sc-sidebar {
        position: fixed;
        top: 0;
        left: 0;
        bottom: 0;
        height: 100dvh;
        visibility: hidden;
        width: min(300px, 86vw);
        z-index: var(--ngxsmk-z-modal, 1400);
        transform: translateX(-100%);
        transition: transform 0.2s ease;
      }
      .sc-sidebar--open {
        visibility: visible;
        transform: translateX(0);
        box-shadow: var(--shadow-xl);
      }
      .sc-sidebar__close-btn {
        display: inline-flex;
      }
      .sc-sidebar__header {
        padding-right: 3rem;
      }
      .sc-backdrop {
        display: block;
        position: fixed;
        inset: 0;
        z-index: var(--ngxsmk-z-overlay, 1300);
        background: rgba(9, 9, 11, 0.5);
        backdrop-filter: blur(4px);
      }
    }
  `,
})
export class ShowcaseLayout {
  protected readonly version = APP_VERSION;
  protected readonly searchQuery = signal('');
  protected readonly mobileOpen = signal(false);
  protected readonly isSearchFocused = signal(false);
  protected readonly currentUrl = signal('');

  protected readonly expandedGroups = signal<Set<string>>(
    new Set(['Forms', 'Content', 'Navigation', 'AI', 'Enterprise']),
  );

  @ViewChild('contentEl') contentEl?: ElementRef<HTMLElement>;
  @ViewChild('searchInput') searchInput?: ElementRef<HTMLInputElement>;
  private readonly menuTrigger = viewChild.required<ElementRef<HTMLButtonElement>>('menuTrigger');
  private readonly router = inject(Router);

  constructor() {
    this.currentUrl.set(this.router.url);

    this.router.events
      .pipe(
        takeUntilDestroyed(),
        filter((event) => event instanceof NavigationEnd),
      )
      .subscribe(() => {
        this.currentUrl.set(this.router.url);

        const activeGroup = this.allGroups.find((g) =>
          g.categories.some((c) => this.router.url.includes(`/showcase/${c.path}`)),
        );
        if (activeGroup) {
          this.expandedGroups.update((groups) => {
            if (!groups.has(activeGroup.label)) {
              const next = new Set(groups);
              next.add(activeGroup.label);
              return next;
            }
            return groups;
          });
        }

        setTimeout(() => {
          const tree = this.router.parseUrl(this.router.url);
          if (tree.fragment) {
            const scrollToTarget = () => {
              const el = document.getElementById(tree.fragment!);
              if (el) {
                el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                return true;
              }
              return false;
            };
            if (scrollToTarget()) return;
            requestAnimationFrame(() => {
              scrollToTarget();
            });
            return;
          }
          if (this.contentEl) {
            this.contentEl.nativeElement.scrollTop = 0;
          }
          window.scrollTo(0, 0);
        }, 0);
      });
  }

  protected openCategories(): void {
    this.mobileOpen.set(true);
    requestAnimationFrame(() => this.searchInput?.nativeElement.focus());
  }

  protected closeCategories(): void {
    this.mobileOpen.set(false);
    this.menuTrigger().nativeElement.focus();
  }

  @HostListener('window:resize')
  protected onResize(): void {
    if (window.innerWidth > 960) this.mobileOpen.set(false);
  }

  @HostListener('window:keydown', ['$event'])
  handleGlobalKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape' && this.mobileOpen() && !this.searchQuery()) {
      this.closeCategories();
      return;
    }
    if (
      event.key === '/' &&
      !(
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLTextAreaElement ||
        (event.target as HTMLElement)?.isContentEditable
      )
    ) {
      event.preventDefault();
      if (window.innerWidth <= 960 && !this.mobileOpen()) {
        this.openCategories();
        return;
      }
      this.searchInput?.nativeElement.focus();
      this.searchInput?.nativeElement.select();
    }
  }

  protected clearSearch(): void {
    this.searchQuery.set('');
  }

  protected toggleGroup(label: string): void {
    this.expandedGroups.update((groups) => {
      const next = new Set(groups);
      if (next.has(label)) {
        next.delete(label);
      } else {
        next.add(label);
      }
      return next;
    });
  }

  protected toggleAllGroups(): void {
    if (this.expandedGroups().size > 0) {
      this.expandedGroups.set(new Set());
    } else {
      this.expandedGroups.set(new Set(this.allGroups.map((g) => g.label)));
    }
  }

  protected isGroupExpanded(label: string): boolean {
    if (this.searchQuery().trim().length > 0) {
      return true;
    }
    return this.expandedGroups().has(label);
  }

  protected isGroupRouteActive(group: CategoryGroup): boolean {
    return group.categories.some((c) => this.currentUrl().includes(`/showcase/${c.path}`));
  }

  protected isCategoryActive(path: string): boolean {
    const urlWithoutHash = this.currentUrl().split('?')[0].split('#')[0];
    const hash = this.currentUrl().includes('#') ? this.currentUrl().split('#')[1] : '';
    return urlWithoutHash === `/showcase/${path}` && !hash;
  }

  protected isItemActive(path: string, item: string): boolean {
    const urlWithoutHash = this.currentUrl().split('?')[0].split('#')[0];
    const hash = this.currentUrl().includes('#') ? this.currentUrl().split('#')[1] : '';
    return urlWithoutHash === `/showcase/${path}` && hash === this.toSlug(item);
  }

  protected navigateToCategory(path: string): void {
    this.mobileOpen.set(false);
    const targetUrl = `/showcase/${path}`;
    if (this.currentUrl().split('?')[0].split('#')[0] === targetUrl) {
      if (this.contentEl) {
        this.contentEl.nativeElement.scrollTop = 0;
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      window.history.replaceState(null, '', targetUrl);
      this.currentUrl.set(targetUrl);
    }
  }

  protected scrollToComponent(path: string, item: string, event?: Event): void {
    this.mobileOpen.set(false);
    const slug = this.toSlug(item);
    const targetUrl = `/showcase/${path}`;
    const currentBasePath = this.currentUrl().split('?')[0].split('#')[0];

    if (currentBasePath === targetUrl) {
      if (event) {
        event.preventDefault();
      }
      const el = document.getElementById(slug);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        window.history.replaceState(null, '', `${targetUrl}#${slug}`);
        this.currentUrl.set(`${targetUrl}#${slug}`);
      }
    }
  }

  protected toSlug(item: string): string {
    return toShowcaseSlug(item);
  }

  protected groupItemCount(group: CategoryGroup): number {
    return group.categories.reduce((sum, cat) => sum + cat.items.length, 0);
  }

  private readonly allGroups: CategoryGroup[] = SHOWCASE_GROUPS;

  protected readonly filteredGroups = computed(() => {
    const q = this.searchQuery().toLowerCase().trim();
    if (!q) return this.allGroups;

    return this.allGroups
      .map((g) => {
        const groupMatches =
          g.label.toLowerCase().includes(q) ||
          this.groupLabelKey(g.label).toLowerCase().includes(q);

        const matchingCats = g.categories
          .map((c) => {
            const catMatches =
              c.label.toLowerCase().includes(q) || c.path.toLowerCase().includes(q);

            const matchingItems = c.items.filter(
              (item) => groupMatches || catMatches || item.toLowerCase().includes(q),
            );

            return {
              ...c,
              items: matchingItems,
            };
          })
          .filter((c) => c.items.length > 0);

        return {
          ...g,
          categories: matchingCats,
        };
      })
      .filter((g) => g.categories.length > 0);
  });

  protected readonly totalMatches = computed(() => {
    const q = this.searchQuery().trim();
    if (!q) return 0;
    return this.filteredGroups().reduce(
      (sum, g) => sum + g.categories.reduce((cSum, c) => cSum + c.items.length, 0),
      0,
    );
  });

  protected readonly GROUP_LABEL_KEY: Record<string, string> = {
    Content: 'showcase.group.content',
    Navigation: 'category.navigation',
    Layout: 'category.layout',
    Forms: 'category.forms',
    Feedback: 'category.feedback',
    'Data Display': 'category.data-display',
    Overlay: 'category.overlay',
    Charts: 'category.charts',
    AI: 'category.ai',
    Enterprise: 'category.enterprise',
    Utilities: 'showcase.group.utilities',
  };

  groupLabelKey(label: string): string {
    return this.GROUP_LABEL_KEY[label] ?? label;
  }
}
