import { NgxsmkTableRow, NgxsmkTableHeaderCell, NgxsmkTableCell } from '@ngxsmk/core/table-cell';
import { NgxsmkFlex } from '@ngxsmk/core/flex';
import { NgxsmkInputDirective } from '@ngxsmk/core/input';
import { NgxsmkText } from '@ngxsmk/core/text';
import { NgxsmkButton } from '@ngxsmk/core/button';
import { NgxsmkHeading } from '@ngxsmk/core/heading';
import { NgxsmkLink } from '@ngxsmk/core/link';
import { NgxsmkCode } from '@ngxsmk/core/code';
import { NgxsmkBadge } from '@ngxsmk/core/badge';
import {
  Component,
  computed,
  effect,
  inject,
  signal,
  ChangeDetectionStrategy,
} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { TranslatePipe } from '@ngx-translate/core';
import { PageHeading } from '../../core/page-heading';
import { AppNav } from '../../nav/nav';
import { DemoFooter } from '../../core/demo-footer';
import { NgxsmkSelect, NgxsmkSelectOption } from '@ngxsmk/core/select';
import {
  CATEGORY_LABELS,
  ComponentRegistry,
  ComponentCategory,
} from '../../core/component-registry';
import { resolveComponentShowcase } from '../../core/showcase-catalog';

interface ApiInput {
  name: string;
  type: string;
  required?: boolean;
  twoWay?: boolean;
  default?: string;
}
interface ApiOutput {
  name: string;
  type: string;
}
interface ApiEntry {
  entryPoint: string;
  name: string;
  kind: string;
  selector: string;
  description: string;
  inputs: ApiInput[];
  outputs: ApiOutput[];
}
interface ApiDb {
  version: string;
  components: ApiEntry[];
}

/**
 * Generated API reference. Data comes from /component-api.json, which is
 * produced by tools/scripts/generate-ai-docs.mjs from the component sources —
 * the same pipeline that feeds llms.txt and the MCP server.
 */
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'api-reference-page',
  standalone: true,
  imports: [
    NgxsmkTableRow,
    NgxsmkTableHeaderCell,
    NgxsmkTableCell,
    NgxsmkFlex,
    NgxsmkInputDirective,
    NgxsmkText,
    NgxsmkButton,
    NgxsmkHeading,
    NgxsmkLink,
    NgxsmkCode,
    NgxsmkBadge,
    PageHeading,
    AppNav,
    DemoFooter,
    RouterLink,
    NgxsmkSelect,
    TranslatePipe,
  ],
  template: `
    <app-nav />

    <div id="main-content" tabindex="-1" class="api-container">
      <demo-page-heading
        icon="api"
        heading="API reference"
        eyebrow="Registry &middot; {{ db()?.components?.length ?? 0 }} components"
        >{{ 'api.subtitle' | translate }}</demo-page-heading
      >
      <div class="api-search-row">
        <input
          ngxsmkInput
          class="api-search"
          type="search"
          [placeholder]="'api.searchPlaceholder' | translate"
          [value]="query()"
          (input)="onQuery($event)"
          [attr.aria-label]="'api.searchPlaceholder' | translate"
        />
        <div class="api-category">
          <ngxsmk-select
            [placeholder]="'api.allCategories' | translate"
            [options]="categoryOptions()"
            [value]="selectedCategory()"
            (changed)="onCategoryChange($event)"
          />
        </div>
      </div>

      @if (!db()) {
        <ngxsmk-text variant="inherit" color="inherit" class="api-loading">{{
          'api.loading' | translate
        }}</ngxsmk-text>
      } @else {
        <div class="api-layout">
          <aside class="api-sidebar">
            <div class="api-sidebar-inner">
              @for (group of filteredGroups(); track group.entryPoint) {
                <div class="api-sidebar-group">
                  <span class="api-sidebar-entry">{{ group.entryPoint }}</span>
                  @for (c of group.items; track c.name) {
                    <button
                      ngxsmk-button
                      variant="ghost"
                      size="sm"
                      type="button"
                      class="api-sidebar-link"
                      [class.active]="activeName() === c.name"
                      (click)="scrollTo(c.name)"
                    >
                      {{ c.name }}
                    </button>
                  }
                </div>
              }
            </div>
          </aside>

          <main class="api-main">
            @if (filteredGroups().length === 0) {
              <ngxsmk-text variant="inherit" color="inherit" class="api-loading">
                {{ 'api.noMatch' | translate: { query: query() } }}
              </ngxsmk-text>
            }
            @for (group of filteredGroups(); track group.entryPoint) {
              @for (c of group.items; track c.name) {
                <section class="api-entry" [id]="c.name" tabindex="-1">
                  <div class="api-entry-head">
                    <ngxsmk-heading level="h2" class="api-entry-name">
                      <a
                        ngxsmk-link
                        class="api-entry-link"
                        [routerLink]="showcaseCommands(c)"
                        [fragment]="showcaseFragment(c)"
                        >{{ c.name }}</a
                      >
                    </ngxsmk-heading>
                    <span class="api-kind" [attr.data-kind]="c.kind">{{ c.kind }}</span>
                    <button
                      ngxsmk-button
                      variant="ghost"
                      size="sm"
                      class="api-anchor"
                      type="button"
                      [title]="'api.copyLink' | translate: { name: c.name }"
                      (click)="copyLink(c.name)"
                    >
                      #
                    </button>
                  </div>

                  <div class="api-meta-list">
                    <ngxsmk-flex
                      align="center"
                      gap="var(--ngxsmk-space-2)"
                      wrap
                      class="api-meta-row"
                    >
                      <code ngxsmk-code class="api-entry-meta">{{ c.selector }}</code>
                      <button
                        ngxsmk-button
                        variant="ghost"
                        size="sm"
                        class="api-copy"
                        type="button"
                        (click)="copy(c.selector, 'sel-' + c.name)"
                      >
                        {{
                          copiedKey() === 'sel-' + c.name
                            ? ('api.copied' | translate)
                            : ('api.copy' | translate)
                        }}
                      </button>
                    </ngxsmk-flex>
                    <ngxsmk-flex
                      align="center"
                      gap="var(--ngxsmk-space-2)"
                      wrap
                      class="api-meta-row"
                    >
                      <code ngxsmk-code class="api-entry-meta"
                        >import {{ '{' }} {{ c.name }} {{ '}' }} from '{{ c.entryPoint }}'</code
                      >
                      <button
                        ngxsmk-button
                        variant="ghost"
                        size="sm"
                        class="api-copy"
                        type="button"
                        (click)="copy(importLine(c), 'imp-' + c.name)"
                      >
                        {{
                          copiedKey() === 'imp-' + c.name
                            ? ('api.copied' | translate)
                            : ('api.copy' | translate)
                        }}
                      </button>
                    </ngxsmk-flex>
                  </div>

                  @if (c.description) {
                    <ngxsmk-text variant="inherit" color="inherit" class="api-entry-desc">{{
                      c.description
                    }}</ngxsmk-text>
                  }

                  @if (c.inputs.length) {
                    <ngxsmk-heading level="h3" class="api-table-title">{{
                      'api.inputs' | translate
                    }}</ngxsmk-heading>
                    <div class="api-table-wrap">
                      <table class="api-table">
                        <thead>
                          <tr ngxsmkTableRow>
                            <th ngxsmkTableHeaderCell>{{ 'api.colName' | translate }}</th>
                            <th ngxsmkTableHeaderCell>{{ 'api.colType' | translate }}</th>
                            <th ngxsmkTableHeaderCell>{{ 'api.colDefault' | translate }}</th>
                          </tr>
                        </thead>
                        <tbody>
                          @for (i of c.inputs; track i.name) {
                            <tr ngxsmkTableRow>
                              <td ngxsmkTableCell>
                                <code ngxsmk-code>{{
                                  i.twoWay ? '[(' + i.name + ')]' : '[' + i.name + ']'
                                }}</code>
                                @if (i.required) {
                                  <ngxsmk-badge variant="error" class="api-tag api-tag--required">{{
                                    'api.required' | translate
                                  }}</ngxsmk-badge>
                                }
                                @if (i.twoWay) {
                                  <ngxsmk-badge
                                    variant="secondary"
                                    class="api-tag api-tag--twoway"
                                    >{{ 'api.twoway' | translate }}</ngxsmk-badge
                                  >
                                }
                              </td>
                              <td ngxsmkTableCell [attr.data-label]="'api.colType' | translate">
                                <code ngxsmk-code class="api-type">{{ i.type }}</code>
                              </td>
                              <td ngxsmkTableCell [attr.data-label]="'api.colDefault' | translate">
                                @if (i.default) {
                                  <code ngxsmk-code>{{ i.default }}</code>
                                } @else {
                                  <span class="api-muted">—</span>
                                }
                              </td>
                            </tr>
                          }
                        </tbody>
                      </table>
                    </div>
                  }

                  @if (c.outputs.length) {
                    <ngxsmk-heading level="h3" class="api-table-title">{{
                      'api.outputs' | translate
                    }}</ngxsmk-heading>
                    <div class="api-table-wrap">
                      <table class="api-table">
                        <thead>
                          <tr ngxsmkTableRow>
                            <th ngxsmkTableHeaderCell>{{ 'api.colName' | translate }}</th>
                            <th ngxsmkTableHeaderCell>{{ 'api.colEmits' | translate }}</th>
                          </tr>
                        </thead>
                        <tbody>
                          @for (o of c.outputs; track o.name) {
                            <tr ngxsmkTableRow>
                              <td ngxsmkTableCell>
                                <code ngxsmk-code>({{ o.name }})</code>
                              </td>
                              <td ngxsmkTableCell [attr.data-label]="'api.colEmits' | translate">
                                <code ngxsmk-code class="api-type">{{ o.type }}</code>
                              </td>
                            </tr>
                          }
                        </tbody>
                      </table>
                    </div>
                  }
                </section>
              }
            }
          </main>
        </div>
      }
    </div>
    <demo-footer />
  `,
  styles: `
    :host {
      display: block;
      background: var(--color-bg-page);
      min-height: calc(100vh - var(--header-height, 56px));
    }

    .api-container {
      max-width: var(--max-content-width, 1200px);
      margin: 0 auto;
      padding: 0 1.25rem 3.5rem;
      font-family: var(--font-family-body);
      color: var(--color-text-main);
    }

    .api-search-row {
      margin-bottom: var(--ngxsmk-space-6);
      padding: var(--ngxsmk-space-3);
      border-radius: var(--radius-lg);
      background: var(--color-bg-sidebar);
      border: 1px solid var(--color-border);
      display: flex;
      gap: 0.75rem;
      flex-wrap: wrap;
      align-items: center;
    }

    .api-search {
      flex: 1 1 280px;
      height: var(--ngxsmk-control-height);
      padding: 0 0.85rem;
      font-size: 0.86rem;
      font-family: inherit;
      color: var(--color-text-main);
      background: var(--color-bg-card);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-md);
      outline: none;
      transition:
        border-color 0.14s ease,
        box-shadow 0.14s ease;
    }

    .api-search:focus {
      border-color: var(--color-text-main);
      box-shadow: 0 0 0 3px color-mix(in srgb, var(--color-text-main) 10%, transparent);
    }

    .api-category {
      flex: 0 0 auto;
      width: 220px;
      max-width: 100%;
    }

    @media (max-width: 640px) {
      .api-category {
        width: 100%;
      }
    }

    .api-loading {
      color: var(--color-text-muted);
      font-size: 0.92rem;
      padding: 2rem 0;
    }

    .api-layout {
      display: grid;
      grid-template-columns: 240px minmax(0, 1fr);
      gap: 2rem;
      align-items: start;
    }

    .api-sidebar {
      position: sticky;
      top: calc(var(--header-height, 56px) + 1.25rem);
      max-height: calc(100vh - var(--header-height, 56px) - 2.5rem);
    }

    .api-sidebar-inner {
      max-height: inherit;
      overflow-y: auto;
      padding-right: 0.5rem;
      scrollbar-width: thin;
    }

    .api-sidebar-group {
      margin-bottom: 1rem;
    }

    .api-sidebar-entry {
      display: block;
      font-family: var(--font-family-mono);
      font-size: 0.68rem;
      font-weight: 600;
      color: var(--color-text-dim);
      margin-bottom: 0.25rem;
      word-break: break-all;
    }

    .api-sidebar-link {
      display: block;
      width: 100%;
      text-align: left;
      font: inherit;
      border: 0;
      background: transparent;
      cursor: pointer;
      font-size: 0.8rem;
      color: var(--color-text-muted);
      padding: 0.3rem 0.55rem;
      border-radius: 6px;
      transition:
        background-color 0.12s ease,
        color 0.12s ease;
    }

    .api-sidebar-link:hover {
      background: var(--color-bg-elevated);
      color: var(--color-text-main);
    }

    .api-sidebar-link.active {
      color: var(--color-text-main);
      background: var(--color-bg-elevated);
      font-weight: 600;
    }

    @media (max-width: 900px) {
      .api-layout {
        grid-template-columns: minmax(0, 1fr);
      }
      .api-sidebar {
        display: none;
      }
    }

    .api-entry {
      margin-bottom: 1.5rem;
      scroll-margin-top: calc(var(--header-height, 56px) + 1.25rem);
      background: var(--color-bg-card);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-lg);
      padding: 1.25rem 1.35rem;
      transition: border-color 0.14s ease;
    }

    .api-entry:hover {
      border-color: var(--color-border-light);
    }

    .api-entry:focus-visible {
      outline: 2px solid var(--brand-accent);
      outline-offset: 2px;
    }

    .api-entry-head {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 0.6rem;
      margin-bottom: 0.85rem;
      padding-bottom: 0.75rem;
      border-bottom: 1px solid var(--color-border);
    }

    ngxsmk-heading.api-entry-name {
      font-family: var(--font-family-display);
      font-size: 1.15rem;
      font-weight: 600;
      letter-spacing: -0.02em;
      margin: 0;
      color: var(--color-text-main);
    }

    .api-entry-link {
      color: inherit;
      text-decoration: none;
      transition: color 0.14s ease;
    }

    .api-entry-link:hover {
      color: var(--brand-accent);
    }

    .api-kind {
      font-family: var(--font-family-mono);
      font-size: 0.68rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      padding: 0.12rem 0.45rem;
      border-radius: 5px;
      border: 1px solid var(--color-border);
      background: var(--color-bg-sidebar);
      color: var(--color-text-dim);
      white-space: nowrap;
    }

    .api-kind[data-kind='Component'],
    .api-kind[data-kind='component'] {
      color: var(--brand-accent);
      border-color: color-mix(in srgb, var(--brand-accent) 30%, transparent);
      background: var(--brand-accent-soft);
    }

    .api-anchor {
      margin-left: auto;
      width: 26px;
      height: 26px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-family: var(--font-family-mono);
      font-size: 0.8rem;
      color: var(--color-text-dim);
      background: transparent;
      border: 1px solid var(--color-border);
      border-radius: 6px;
      cursor: pointer;
      transition:
        color 0.12s ease,
        border-color 0.12s ease;
    }

    .api-anchor:hover {
      color: var(--color-text-main);
      border-color: var(--color-border-light);
    }

    .api-meta-list {
      display: flex;
      flex-direction: column;
      gap: 0.45rem;
      margin-bottom: 0.85rem;
    }

    .api-entry-meta {
      font-family: var(--font-family-mono);
      font-size: 0.78rem;
      color: var(--color-text-main);
      background: var(--color-bg-sidebar);
      border: 1px solid var(--color-border);
      border-radius: 6px;
      padding: 0.28rem 0.6rem;
      word-break: break-all;
    }

    .api-copy {
      flex: 0 0 auto;
      font-family: inherit;
      font-size: 0.74rem;
      font-weight: 550;
      color: var(--color-text-muted);
      background: var(--color-bg-card);
      border: 1px solid var(--color-border);
      border-radius: 6px;
      padding: 0.24rem 0.6rem;
      cursor: pointer;
      transition:
        color 0.12s ease,
        border-color 0.12s ease,
        background-color 0.12s ease;
    }

    .api-copy:hover {
      background: var(--color-bg-elevated);
      color: var(--color-text-main);
      border-color: var(--color-border-light);
    }

    .api-entry-desc {
      font-size: 0.88rem;
      color: var(--color-text-muted);
      line-height: 1.6;
      margin: 0.6rem 0 1rem;
      max-width: 48rem;
    }

    ngxsmk-heading.api-table-title {
      font-family: var(--font-family-mono);
      font-size: 0.7rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: var(--color-text-dim);
      margin: 1rem 0 0.5rem;
    }

    .api-table-wrap {
      overflow-x: auto;
      border: 1px solid var(--color-border);
      border-radius: var(--radius-md);
      background: var(--color-bg-card);
    }

    .api-table {
      min-width: 32rem;
      width: 100%;
      border-collapse: collapse;
      font-size: 0.82rem;
    }

    .api-table thead th {
      text-align: start;
      font-family: var(--font-family-mono);
      font-size: 0.68rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--color-text-dim);
      background: var(--color-bg-sidebar);
      padding: 0.6rem 0.85rem;
      white-space: nowrap;
      border-bottom: 1px solid var(--color-border);
    }

    .api-table td:nth-child(2) {
      min-width: 9rem;
    }
    .api-table td {
      padding: 0.6rem 0.85rem;
      border-top: 1px solid var(--color-border);
      color: var(--color-text-main);
      vertical-align: top;
    }

    .api-table tbody tr:first-child td {
      border-top: none;
    }

    .api-table tbody tr:hover td {
      background: var(--color-bg-sidebar);
    }

    .api-table code {
      font-family: var(--font-family-mono);
      font-size: 0.78rem;
    }

    .api-type {
      color: var(--brand-accent);
      overflow-wrap: anywhere;
    }

    @media (max-width: 640px) {
      .api-table {
        min-width: 0;
        display: block;
      }
      .api-table thead {
        position: absolute;
        clip-path: inset(50%);
        width: 1px;
        overflow: hidden;
      }
      .api-table tbody {
        display: block;
      }
      .api-table tbody tr {
        display: grid;
        padding: var(--ngxsmk-space-3);
        gap: var(--ngxsmk-space-1);
      }
      .api-table tbody tr + tr {
        border-top: 1px solid var(--color-border);
      }
      .api-table tbody td {
        border: none;
        padding: 0;
        overflow-wrap: anywhere;
        min-width: 0;
      }
      .api-table td:first-child {
        font-weight: 600;
      }
      .api-table td[data-label] {
        display: grid;
        grid-template-columns: minmax(0, 30%) minmax(0, 1fr);
        gap: var(--ngxsmk-space-2);
      }
      .api-table td[data-label]::before {
        content: attr(data-label);
        color: var(--color-text-muted);
      }
    }

    .api-tag {
      display: inline-block;
      margin-left: 0.35rem;
      font-family: var(--font-family-mono);
      font-size: 0.64rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      padding: 0.08rem 0.38rem;
      border-radius: 4px;
    }

    .api-tag--required {
      color: #e11d48;
      background: rgba(225, 29, 72, 0.12);
    }

    .api-tag--twoway {
      color: var(--brand-accent);
      background: var(--brand-accent-soft);
    }

    .api-muted {
      color: var(--color-text-dim);
    }
  `,
})
export class ApiReferencePage {
  private readonly http = inject(HttpClient);

  protected readonly db = signal<ApiDb | undefined>(undefined);
  protected readonly query = signal('');
  protected readonly activeName = signal('');
  protected readonly copiedKey = signal<string | null>(null);
  protected readonly selectedCategory = signal('');

  private readonly registry = inject(ComponentRegistry);

  protected readonly entryCategory = computed(() => {
    const map: Record<string, ComponentCategory> = {};
    for (const c of this.registry.allComponents()) {
      map[c.name] = c.category;
    }
    return map;
  });

  protected categoryOf(c: ApiEntry): string {
    return this.entryCategory()[c.name] ?? resolveComponentShowcase(c.name, c.entryPoint).category;
  }

  protected showcaseCommands(c: ApiEntry): string[] {
    return resolveComponentShowcase(c.name, c.entryPoint).commands;
  }

  protected showcaseFragment(c: ApiEntry): string | undefined {
    return resolveComponentShowcase(c.name, c.entryPoint).fragment;
  }

  protected readonly categoryOptions = computed<NgxsmkSelectOption[]>(() => {
    const data = this.db();
    if (!data) return [];
    const present = new Set<string>();
    for (const c of data.components) present.add(this.categoryOf(c));
    const ORDER: ComponentCategory[] = [
      'content-typography',
      'form',
      'layout',
      'navigation',
      'data-display',
      'feedback',
      'overlay',
      'chart',
      'ai',
      'enterprise',
      'utility',
      'other',
    ];
    const opts: NgxsmkSelectOption[] = [];
    for (const k of ORDER) {
      if (present.has(k)) {
        opts.push({ value: k, label: CATEGORY_LABELS[k] ?? k });
      }
    }
    return opts;
  });

  protected onCategoryChange(value: string) {
    this.selectedCategory.set(value);
    if (!value) return;
    setTimeout(() => {
      const first = document.querySelector<HTMLElement>('.api-main .api-entry');
      first?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 0);
  }

  protected scrollTo(name: string) {
    const el = document.getElementById(name);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    el.focus({ preventScroll: true });
  }

  private observer?: IntersectionObserver;

  protected readonly filteredGroups = computed(() => {
    const data = this.db();
    if (!data) return [];
    const q = this.query().trim().toLowerCase();
    const selCat = this.selectedCategory();
    const normalizedSelector = q.replace(/\s*,\s*/g, ',');
    const exactSelector = q
      ? data.components.filter(
          (c) => c.selector.toLowerCase().replace(/\s*,\s*/g, ',') === normalizedSelector,
        )
      : [];
    const matches = exactSelector.length
      ? exactSelector
      : q
        ? data.components.filter(
            (c) =>
              c.name.toLowerCase().includes(q) ||
              c.selector.toLowerCase().includes(q) ||
              c.entryPoint.toLowerCase().includes(q) ||
              c.description.toLowerCase().includes(q) ||
              c.inputs.some((i) => i.name.toLowerCase().includes(q)) ||
              c.outputs.some((o) => o.name.toLowerCase().includes(q)),
          )
        : data.components;
    const filtered = selCat ? matches.filter((c) => this.categoryOf(c) === selCat) : matches;

    const groups = new Map<string, ApiEntry[]>();
    for (const c of filtered) {
      const list = groups.get(c.entryPoint) ?? [];
      list.push(c);
      groups.set(c.entryPoint, list);
    }
    return Array.from(groups.entries()).map(([entryPoint, items]) => ({ entryPoint, items }));
  });

  constructor() {
    inject(ActivatedRoute)
      .queryParamMap.pipe(takeUntilDestroyed())
      .subscribe((params) => this.query.set(params.get('q') ?? ''));
    effect(() => {
      this.filteredGroups();
      if (this.db()) {
        setTimeout(() => this.setupScrollSpy(), 0);
      }
    });

    this.http.get<ApiDb>('component-api.json').subscribe((data) => this.db.set(data));
  }

  protected onQuery(event: Event) {
    this.query.set((event.target as HTMLInputElement).value);
  }

  protected importLine(c: ApiEntry): string {
    return `import { ${c.name} } from '${c.entryPoint}'`;
  }

  protected async copy(text: string, key: string) {
    try {
      await navigator.clipboard.writeText(text);
      this.copiedKey.set(key);
      setTimeout(() => {
        if (this.copiedKey() === key) this.copiedKey.set(null);
      }, 1500);
    } catch {
      /* clipboard unavailable */
    }
  }

  protected copyLink(name: string) {
    const url = `${location.origin}${location.pathname}#${name}`;
    this.copy(url, 'lnk-' + name);
  }

  private setupScrollSpy() {
    this.observer?.disconnect();
    const entries = Array.from(document.querySelectorAll<HTMLElement>('.api-entry'));
    if (!entries.length) return;
    this.observer = new IntersectionObserver(
      (observed) => {
        const visible = observed
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length) {
          this.activeName.set(visible[0].target.id);
        }
      },
      { rootMargin: '0px 0px -70% 0px', threshold: 0 },
    );
    entries.forEach((e) => this.observer?.observe(e));
  }
}
