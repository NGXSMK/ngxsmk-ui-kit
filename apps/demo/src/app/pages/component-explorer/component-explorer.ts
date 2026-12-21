import { NgxsmkFlex } from '@ngxsmk/core/flex';
import { NgxsmkButtonGroup } from '@ngxsmk/core/button-group';
import { NgxsmkEmptyState } from '@ngxsmk/core/empty-state';
import { NgxsmkVisuallyHidden } from '@ngxsmk/core/visually-hidden';
import { NgxsmkText } from '@ngxsmk/core/text';
import { NgxsmkInputDirective } from '@ngxsmk/core/input';
import { NgxsmkButton } from '@ngxsmk/core/button';
import { NgxsmkBadge } from '@ngxsmk/core/badge';
import { NgxsmkSelect } from '@ngxsmk/core/select';
import { NgxsmkHeading } from '@ngxsmk/core/heading';
import { NgxsmkLink } from '@ngxsmk/core/link';
import { NgxsmkCode } from '@ngxsmk/core/code';
import { Component, inject, signal, computed, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { translate, TranslatePipe } from '@ngx-translate/core';
import {
  ComponentRegistry,
  ComponentMetadata,
  CATEGORY_LABELS,
} from '../../core/component-registry';

@Component({
  selector: 'app-component-explorer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    NgxsmkFlex,
    NgxsmkButtonGroup,
    NgxsmkEmptyState,
    NgxsmkVisuallyHidden,
    NgxsmkText,
    NgxsmkInputDirective,
    NgxsmkButton,
    NgxsmkBadge,
    NgxsmkSelect,
    NgxsmkHeading,
    NgxsmkLink,
    NgxsmkCode,
    RouterLink,
    TranslatePipe,
  ],
  template: `
    <div class="explorer">
      <header class="explorer-header">
        <h1 class="explorer-title">Component catalog</h1>
        <ngxsmk-text variant="inherit" color="inherit" class="explorer-subtitle">
          {{
            'explorer.subtitle'
              | translate
                : { count: registry.totalCount(), categories: registry.categories().length }
          }}
        </ngxsmk-text>

        <ngxsmk-flex align="center" gap="var(--ngxsmk-space-3)" wrap class="explorer-toolbar">
          <div class="explorer-search">
            <svg
              class="explorer-search-icon"
              width="15"
              height="15"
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
              type="search"
              class="explorer-search-input"
              [attr.aria-label]="'explorer.searchPlaceholder' | translate"
              [attr.placeholder]="'explorer.searchPlaceholder' | translate"
              [value]="query()"
              (input)="query.set(searchInput.value)"
            />
            @if (query()) {
              <button
                ngxsmk-button
                variant="ghost"
                size="sm"
                iconOnly
                type="button"
                class="explorer-search-clear"
                [attr.aria-label]="'explorer.clearSearch' | translate"
                (click)="query.set(''); searchInput.value = ''; searchInput.focus()"
              >
                ✕
              </button>
            }
          </div>

          <ngxsmk-badge variant="secondary" class="explorer-count-pill" role="status">
            {{ visibleCount() }} / {{ registry.totalCount() }} components
          </ngxsmk-badge>
          <div ngxsmkButtonGroup class="view-options" role="group" aria-label="Catalog layout">
            @for (view of views; track view) {
              <button
                ngxsmk-button
                variant="ghost"
                size="sm"
                type="button"
                [attr.aria-label]="view + ' view'"
                [attr.title]="view + ' view'"
                [attr.aria-pressed]="layout() === view"
                (click)="layout.set(view)"
              >
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.6"
                  stroke-linejoin="round"
                  stroke-linecap="round"
                  aria-hidden="true"
                >
                  <path
                    [attr.d]="
                      view === 'Grid'
                        ? 'M2 2h6v6H2zM12 2h6v6h-6zM2 12h6v6H2zM12 12h6v6h-6z'
                        : 'M3 4h1m4 0h9M3 10h1m4 0h9M3 16h1m4 0h9'
                    "
                  />
                </svg>
              </button>
            }
          </div>
        </ngxsmk-flex>
        <span ngxsmkVisuallyHidden id="category-filter">Filter by category</span>
        <ngxsmk-select
          class="category-select"
          ariaLabelledby="category-filter"
          [options]="categoryOptions()"
          [value]="selectedCategory() ?? ''"
          (changed)="selectedCategory.set($event || null)"
        />
        <div ngxsmkButtonGroup class="explorer-tabs" role="group" aria-label="Filter by category">
          <button
            ngxsmk-button
            variant="ghost"
            size="sm"
            type="button"
            class="explorer-tab"
            [class.active]="!selectedCategory()"
            [attr.aria-pressed]="!selectedCategory()"
            (click)="selectedCategory.set(null)"
          >
            {{ 'explorer.all' | translate }}
          </button>
          @for (cat of registry.categories(); track cat) {
            <button
              ngxsmk-button
              variant="ghost"
              size="sm"
              type="button"
              class="explorer-tab"
              [class.active]="selectedCategory() === cat"
              [attr.aria-pressed]="selectedCategory() === cat"
              (click)="selectedCategory.set(cat)"
            >
              <span>{{ catLabelKey(cat) | translate }}</span>
              <span class="explorer-tab-count">{{ categoryCount(cat) }}</span>
            </button>
          }
        </div>
      </header>

      @if (!registry.totalCount()) {
        <ngxsmk-text variant="inherit" color="inherit" role="status"
          >Loading components&hellip;</ngxsmk-text
        >
      } @else if (filteredGroups().length === 0) {
        <ngxsmk-empty-state
          class="explorer-empty"
          [title]="'explorer.noMatch' | translate: { query: query() }"
          ><svg
            aria-hidden="true"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
          >
            <circle cx="10" cy="10" r="7" />
            <path d="m15 15 6 6" />
          </svg>
          <button
            ngxsmk-button
            variant="outline"
            size="sm"
            type="button"
            class="btn btn-outline"
            (click)="query.set(''); selectedCategory.set(null); searchInput.focus()"
          >
            {{ 'explorer.clearSearch' | translate }}
          </button></ngxsmk-empty-state
        >
      }

      @for (group of filteredGroups(); track group.category) {
        <section class="explorer-group">
          <div class="explorer-group-header">
            <ngxsmk-heading level="h2" class="explorer-group-title">{{
              catLabelKey(group.category) | translate
            }}</ngxsmk-heading>
            <span class="explorer-group-count">{{ group.components.length }}</span>
          </div>

          <div class="explorer-grid" [class.explorer-list]="layout() === 'List'">
            @for (comp of group.components; track comp.name) {
              <a
                ngxsmk-link
                class="explorer-card"
                [routerLink]="showcaseCommands(comp)"
                [fragment]="showcaseFragment(comp)"
              >
                <div class="explorer-card-header">
                  <span class="explorer-card-name">{{ displayName(comp) }}</span>
                  <svg
                    class="explorer-card-arrow"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </div>

                @if (comp.selector) {
                  <code ngxsmk-code class="explorer-card-selector">{{
                    formatSelector(comp.selector)
                  }}</code>
                }

                <ngxsmk-text variant="inherit" color="inherit" class="explorer-card-desc">{{
                  comp.description
                }}</ngxsmk-text>

                <div class="explorer-card-meta">
                  <ngxsmk-badge variant="secondary" class="explorer-card-tag">{{
                    comp.packageName
                  }}</ngxsmk-badge>
                  @if (comp.inputs.length > 0) {
                    <span class="explorer-card-prop">
                      {{
                        (comp.inputs.length === 1 ? 'explorer.inputCount' : 'explorer.inputsCount')
                          | translate: { count: comp.inputs.length }
                      }}
                    </span>
                  }
                  @if (comp.outputs.length > 0) {
                    <span class="explorer-card-prop"
                      >{{ comp.outputs.length }}
                      {{ comp.outputs.length === 1 ? 'output' : 'outputs' }}</span
                    >
                  }
                </div>
              </a>
            }
          </div>
        </section>
      }
    </div>
  `,
  styles: `
    :host {
      display: block;
    }

    .explorer {
      width: 100%;
    }

    .explorer-header {
      padding: clamp(1.25rem, 3vw, 2.25rem);
      margin-bottom: 2rem;
      border: 1px solid var(--color-border);
      border-radius: var(--radius-lg);
      background: linear-gradient(
        135deg,
        color-mix(in srgb, var(--brand-accent) 9%, var(--color-bg-card)),
        var(--color-bg-card) 60%
      );
    }

    .explorer-title {
      font-family: var(--font-family-display);
      font-size: clamp(1.75rem, 3vw, 2.25rem);
      font-weight: 650;
      letter-spacing: -0.035em;
      line-height: 1.12;
      margin: 0 0 0.5rem;
      color: var(--color-text-main);
    }

    .explorer-subtitle {
      font-size: 0.94rem;
      color: var(--color-text-muted);
      margin: 0 0 1.25rem;
      line-height: 1.6;
      max-width: 42rem;
    }

    .explorer-toolbar {
      margin-bottom: 1rem;
    }

    .explorer-search {
      position: relative;
      flex: 1;
      min-width: min(100%, 260px);
      max-width: 42rem;
    }

    .explorer-search-icon {
      position: absolute;
      inset-inline-start: 0.8rem;
      top: 50%;
      transform: translateY(-50%);
      color: var(--color-text-dim);
      pointer-events: none;
    }

    .explorer-search-input {
      width: 100%;
      height: 44px;
      font-family: inherit;
      padding-inline: 2.35rem;
      border: 1px solid var(--color-border);
      border-radius: var(--radius-md);
      background: var(--color-bg-card);
      font-size: 0.86rem;
      color: var(--color-text-main);
    }

    .explorer-search-clear {
      position: absolute;
      inset-inline-end: 0.45rem;
      top: 50%;
      transform: translateY(-50%);
      width: 24px;
      height: 24px;
      border: none;
      border-radius: 5px;
      background: var(--color-bg-elevated);
      color: var(--color-text-muted);
      font-size: 0.72rem;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    .explorer-search-clear:hover {
      color: var(--color-text-main);
    }

    .explorer-count-pill {
      font-family: var(--font-family-mono);
      font-size: 0.74rem;
      color: var(--color-text-dim);
      padding: 0.3rem 0.65rem;
      border-radius: var(--radius-md);
      border: 1px solid var(--color-border);
      background: var(--color-bg-sidebar);
    }

    .explorer-tabs {
      display: flex;
      flex-wrap: wrap;
      gap: 0.35rem;
    }

    .explorer-tab {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      min-height: 34px;
      padding: 0.34rem 0.68rem;
      border: 1px solid var(--color-border);
      border-radius: 7px;
      background: var(--color-bg-card);
      color: var(--color-text-muted);
      font-family: inherit;
      font-size: 0.78rem;
      font-weight: 500;
      cursor: pointer;
      white-space: nowrap;
      transition:
        border-color 0.12s ease,
        background-color 0.12s ease,
        color 0.12s ease;
    }

    .explorer-tab:hover {
      border-color: var(--color-border-light);
      color: var(--color-text-main);
      background: var(--color-bg-sidebar);
    }

    .explorer-tab.active {
      background: var(--brand-accent-soft);
      border-color: var(--brand-accent);
      color: var(--brand-accent);
      font-weight: 550;
    }

    .explorer-tab-count {
      font-family: var(--font-family-mono);
      font-size: 0.68rem;
      opacity: 0.72;
    }

    .explorer-empty {
      padding: 3rem 1rem;
      text-align: center;
      border: 1px dashed var(--color-border);
      border-radius: var(--radius-lg);
      background: var(--color-bg-sidebar);
    }

    .explorer-group {
      margin-bottom: 2.5rem;
    }

    .explorer-group-header {
      display: flex;
      align-items: center;
      gap: 0.6rem;
      margin-bottom: 0.9rem;
    }

    ngxsmk-heading.explorer-group-title {
      font-family: var(--font-family-display);
      font-size: 1.22rem;
      font-weight: 600;
      letter-spacing: -0.02em;
      margin: 0;
      color: var(--color-text-main);
    }

    .explorer-group-count {
      font-family: var(--font-family-mono);
      font-size: 0.7rem;
      padding: 0.08rem 0.42rem;
      border-radius: 5px;
      border: 1px solid var(--color-border);
      background: var(--color-bg-sidebar);
      color: var(--color-text-dim);
    }

    .explorer-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
      gap: 0.75rem;
    }

    .explorer-card {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      padding: 1rem 1.05rem;
      border: 1px solid var(--color-border);
      border-radius: var(--radius-lg);
      background: var(--color-bg-card);
      text-decoration: none;
      color: inherit;
      min-width: 0;
      transition:
        border-color 0.14s ease,
        background-color 0.14s ease;
    }

    .explorer-card:hover {
      border-color: var(--brand-accent);
      background: var(--color-bg-sidebar);
    }

    .explorer-card:hover .explorer-card-arrow {
      transform: translateX(2px);
      color: var(--color-text-main);
    }

    .explorer-card-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.5rem;
    }

    .explorer-card-name {
      font-size: 1rem;
      font-weight: 600;
      letter-spacing: -0.015em;
      color: var(--color-text-main);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .explorer-card-arrow {
      flex-shrink: 0;
      color: var(--color-text-dim);
      transition:
        transform 0.14s ease,
        color 0.14s ease;
    }

    .explorer-card-selector {
      align-self: flex-start;
      max-width: 100%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-family: var(--font-family-mono);
      font-size: 0.7rem;
      color: var(--brand-accent);
      background: var(--brand-accent-soft);
      padding: 0.12rem 0.42rem;
      border-radius: 5px;
    }

    .explorer-card-desc {
      margin: 0;
      font-size: 0.8rem;
      line-height: 1.5;
      color: var(--color-text-muted);
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .explorer-card-meta {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.35rem;
      margin-top: auto;
      padding-top: 0.65rem;
      border-top: 1px solid var(--color-border);
    }

    .explorer-card-tag,
    .explorer-card-prop {
      font-family: var(--font-family-mono);
      font-size: 0.68rem;
      padding: 0.1rem 0.42rem;
      border-radius: 5px;
      border: 1px solid var(--color-border);
      background: var(--color-bg-sidebar);
      color: var(--color-text-dim);
    }

    .explorer-card-tag {
      color: var(--color-text-muted);
    }

    .explorer-search-input:focus {
      outline: 2px solid var(--brand-accent);
      outline-offset: 2px;
    }

    .explorer-search-input::-webkit-search-cancel-button {
      display: none;
    }
    .view-options {
      margin-inline-start: auto;
      display: flex;
      gap: var(--ngxsmk-space-1);
      padding: var(--ngxsmk-space-1);
      background: var(--color-bg-sidebar);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-md);
    }
    .view-options button {
      display: grid;
      place-items: center;
      width: 36px;
      height: 34px;
      border: none;
      border-radius: var(--radius-sm);
      background: transparent;
      color: var(--color-text-muted);
      cursor: pointer;
    }
    .view-options button[aria-pressed='true'] {
      color: var(--brand-accent);
      background: var(--color-bg-card);
      box-shadow: var(--shadow-sm);
    }
    .explorer-list {
      grid-template-columns: minmax(0, 1fr);
      gap: 0;
      border: 1px solid var(--color-border);
      border-radius: var(--radius-lg);
    }
    .explorer-list .explorer-card {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      align-items: center;
      padding: var(--ngxsmk-space-3);
      border: none;
      border-radius: 0;
    }
    .explorer-list .explorer-card + .explorer-card {
      border-top: 1px solid var(--color-border);
    }
    .explorer-list .explorer-card-selector {
      justify-self: start;
    }
    .explorer-list .explorer-card-desc,
    .explorer-list .explorer-card-meta,
    .explorer-list .explorer-card-arrow,
    .category-select {
      display: none;
    }

    @media (max-width: 760px) {
      .explorer-tabs {
        display: none;
      }
      .category-select {
        display: block;
        width: 100%;
      }
      .explorer-search {
        flex-basis: 100%;
      }
      .explorer-search-input {
        font-size: 1rem;
      }
      .explorer-header {
        margin-bottom: 1.25rem;
        padding-bottom: 1.25rem;
      }
      .explorer-list .explorer-card {
        grid-template-columns: minmax(0, 1fr);
      }
      .explorer-card-name {
        white-space: normal;
        overflow-wrap: anywhere;
      }
    }
    @media (max-width: 640px) {
      .explorer-grid {
        grid-template-columns: minmax(0, 1fr);
      }
    }
  `,
})
export class ComponentExplorer {
  protected readonly registry = inject(ComponentRegistry);

  protected readonly views = ['Grid', 'List'] as const;
  protected readonly layout = signal<(typeof this.views)[number]>('Grid');
  protected readonly query = signal('');
  protected readonly selectedCategory = signal<string | null>(null);

  protected readonly filteredGroups = computed(() => {
    const q = this.query().toLowerCase().trim();
    const cat = this.selectedCategory();
    const groups: { category: string; components: ComponentMetadata[] }[] = [];

    for (const [category, components] of this.registry.byCategory()) {
      if (cat && category !== cat) continue;

      let filtered = components;
      if (q) {
        filtered = components.filter(
          (c: ComponentMetadata) =>
            c.name.toLowerCase().includes(q) ||
            this.displayName(c).toLowerCase().includes(q) ||
            c.description.toLowerCase().includes(q) ||
            c.tags.some((t: string) => t.toLowerCase().includes(q)) ||
            c.selector.toLowerCase().includes(q),
        );
      }

      if (filtered.length > 0) {
        groups.push({ category, components: filtered });
      }
    }
    if (q) {
      const rank = (c: ComponentMetadata) => {
        const name = this.displayName(c).toLowerCase();
        return name === q
          ? 0
          : name.startsWith(q)
            ? 1
            : name.includes(q)
              ? 2
              : c.selector.toLowerCase().includes(q)
                ? 3
                : 4;
      };
      for (const group of groups) group.components.sort((a, b) => rank(a) - rank(b));
      groups.sort((a, b) => rank(a.components[0]) - rank(b.components[0]));
    }
    return groups;
  });

  protected readonly visibleCount = computed(() =>
    this.filteredGroups().reduce((sum, g) => sum + g.components.length, 0),
  );

  private readonly categoryLabels = translate(() => [
    'explorer.all',
    ...this.registry.categories().map((cat) => this.catLabelKey(cat)),
  ]);
  protected readonly categoryOptions = computed(() => {
    const labels = this.categoryLabels() as Record<string, string>;
    return [
      { value: '', label: labels['explorer.all'] + ' (' + this.registry.totalCount() + ')' },
      ...this.registry.categories().map((cat) => ({
        value: cat,
        label: labels[this.catLabelKey(cat)] + ' (' + this.categoryCount(cat) + ')',
      })),
    ];
  });

  protected categoryCount(cat: string): number {
    return this.registry.byCategory().get(cat as never)?.length ?? 0;
  }

  displayName(component: ComponentMetadata): string {
    return component.name
      .replace(/^Ngxsmk/, '')
      .replace(/Directive$|Component$/, '')
      .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
      .replace(/([A-Z])([A-Z][a-z])/g, '$1 $2');
  }

  formatSelector(selector: string): string {
    const primary = selector.split(',')[0].trim();
    if (primary.includes('[')) return primary;
    return `<${primary}>`;
  }

  labelFor(category: string): string {
    return (
      (CATEGORY_LABELS as Record<string, string>)[category] ??
      category.charAt(0).toUpperCase() + category.slice(1)
    );
  }

  protected readonly CATEGORY_LABEL_KEY: Record<string, string> = {
    'content-typography': 'explorer.cat.contentTypography',
    form: 'explorer.cat.form',
    layout: 'explorer.cat.layout',
    navigation: 'explorer.cat.navigation',
    'data-display': 'explorer.cat.dataDisplay',
    feedback: 'explorer.cat.feedback',
    overlay: 'explorer.cat.overlay',
    chart: 'explorer.cat.chart',
    ai: 'explorer.cat.ai',
    enterprise: 'explorer.cat.enterprise',
    utility: 'explorer.cat.utility',
    other: 'explorer.cat.other',
  };

  catLabelKey(category: string): string {
    return this.CATEGORY_LABEL_KEY[category] ?? category;
  }

  showcaseCommands(comp: ComponentMetadata): string[] {
    return this.registry.showcaseTarget(comp).commands;
  }

  showcaseFragment(comp: ComponentMetadata): string | undefined {
    return this.registry.showcaseTarget(comp).fragment;
  }
}
