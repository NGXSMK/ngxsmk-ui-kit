import { NgxsmkHeading } from '@ngxsmk/core/heading';
import { NgxsmkText } from '@ngxsmk/core/text';
import { NgxsmkCard } from '@ngxsmk/core/card';
import {
  Component,
  signal,
  computed,
  inject,
  OnInit,
  ChangeDetectionStrategy,
} from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { TranslatePipe } from '@ngx-translate/core';
import { PageHeading } from '../../core/page-heading';
import { AppNav } from '../../nav/nav';
import { DemoFooter } from '../../core/demo-footer';
import { NgxsmkButton } from '@ngxsmk/core/button';

interface MilestoneItem {
  text: string;
  detail: string;
}

interface Milestone {
  quarter: string;
  title: string;
  status: 'shipped' | 'in-progress' | 'planned';
  description: string;
  items: MilestoneItem[];
}

const STATUS_META: Record<string, { color: string; bg: string; icon: string }> = {
  shipped: { color: '#22c55e', bg: '#22c55e18', icon: '✓' },
  'in-progress': { color: '#f59e0b', bg: '#f59e0b18', icon: '●' },
  planned: { color: '#0891b2', bg: '#0891b218', icon: '○' },
};

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'roadmap-page',
  standalone: true,
  imports: [
    NgxsmkHeading,
    NgxsmkText,
    NgxsmkCard,
    PageHeading,
    AppNav,
    DemoFooter,
    NgxsmkButton,
    TranslatePipe,
  ],
  template: `
    <app-nav />

    <main id="main-content" tabindex="-1" class="rm">
      <!-- ═══════════════ HERO ═══════════════ -->
      <demo-page-heading
        icon="roadmap"
        heading="Product roadmap"
        eyebrow="{{ milestones.length }} milestones"
        >{{ 'roadmap.subtitle' | translate }}</demo-page-heading
      >

      <!-- ═══════════════ LEGEND ═══════════════ -->
      <section class="rm-legend" aria-label="Filter by milestone status">
        <button
          ngxsmk-button
          variant="ghost"
          size="sm"
          type="button"
          class="rm-legend__item"
          [attr.aria-pressed]="!filter()"
          (click)="filter.set(null)"
        >
          All {{ milestones.length }}
        </button>
        @for (entry of statusEntries; track entry[0]) {
          <button
            ngxsmk-button
            variant="ghost"
            size="sm"
            type="button"
            class="rm-legend__item"
            [attr.aria-pressed]="filter() === entry[0]"
            (click)="filter.set(entry[0])"
          >
            <span
              class="rm-legend__dot"
              [style.background]="entry[1].color"
              [style.box-shadow]="'0 0 6px ' + entry[1].color + '40'"
            ></span>
            <span class="rm-legend__label">{{ entry[0].replace('-', ' ') }}</span>
          </button>
        }
      </section>

      <!-- ═══════════════ TIMELINE ═══════════════ -->
      <section class="rm-timeline">
        <div class="rm-timeline__line"></div>

        @for (m of visibleMilestones(); track m.quarter) {
          <article class="rm-card" [class.rm-card--current]="m.status === 'in-progress'">
            <div
              class="rm-card__dot"
              [style.background]="STATUS_META[m.status].color"
              [style.box-shadow]="'0 0 0 4px ' + STATUS_META[m.status].color + '25'"
            ></div>

            <div class="rm-card__head">
              <div class="rm-card__head-top">
                <span class="rm-card__quarter">{{ m.quarter }}</span>
                <span
                  class="rm-card__status"
                  [style.background]="STATUS_META[m.status].bg"
                  [style.color]="STATUS_META[m.status].color"
                >
                  {{ STATUS_META[m.status].icon }}
                  {{
                    m.status === 'in-progress'
                      ? ('roadmap.status.inProgress' | translate)
                      : m.status === 'shipped'
                        ? ('roadmap.status.shipped' | translate)
                        : ('roadmap.status.planned' | translate)
                  }}
                </span>
              </div>
              <ngxsmk-heading level="h2" class="rm-card__title">{{ m.title }}</ngxsmk-heading>
              <ngxsmk-text variant="inherit" color="inherit" class="rm-card__desc">{{
                m.description
              }}</ngxsmk-text>
            </div>

            <ul class="rm-card__items">
              @for (item of m.items; track item.text) {
                <li class="rm-item" [class.rm-item--done]="m.status === 'shipped'">
                  <span
                    class="rm-item__check"
                    [style.border-color]="
                      m.status === 'shipped' ? '#22c55e' : 'var(--ngxsmk-color-outline)'
                    "
                    [style.background]="m.status === 'shipped' ? '#22c55e' : 'transparent'"
                  >
                    @if (m.status === 'shipped') {
                      <svg viewBox="0 0 12 12" fill="none" width="10" height="10">
                        <path
                          d="M2.5 6l2.5 2.5 4.5-5"
                          stroke="#fff"
                          stroke-width="1.5"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                      </svg>
                    }
                  </span>
                  <div class="rm-item__text">
                    <span class="rm-item__name">{{ item.text }}</span>
                    <span class="rm-item__detail">{{ item.detail }}</span>
                  </div>
                </li>
              }
            </ul>
          </article>
        }
      </section>

      <!-- ═══════════════ FOOTER CTA ═══════════════ -->
      <section class="rm-footer">
        <ngxsmk-card class="rm-footer__card">
          <div class="rm-footer__icon">
            <svg viewBox="0 0 24 24" fill="none" width="28" height="28">
              <path
                d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                fill="currentColor"
              />
            </svg>
          </div>
          <ngxsmk-heading level="h3" class="rm-footer__title">{{
            'roadmap.footerTitle' | translate
          }}</ngxsmk-heading>
          <ngxsmk-text variant="inherit" color="inherit" class="rm-footer__sub">
            {{ 'roadmap.footerSub' | translate }}
          </ngxsmk-text>
          <div class="rm-footer__actions">
            <a
              ngxsmk-button
              variant="outline"
              href="https://github.com/ngxsmk/ngxsmk-ui-kit/issues"
              target="_blank"
              rel="noopener"
            >
              {{ 'roadmap.footerCta' | translate }}
            </a>
          </div>
        </ngxsmk-card>
      </section>
    </main>
    <demo-footer />
  `,
  styles: `
    :host {
      --rm-max: 880px;
      display: block;
      font-family: var(--font-body, 'Inter', system-ui, sans-serif);
      color: var(--color-text-main, #0f172a);
    }

    /* ═══════════════ HERO ═══════════════ */
    demo-page-heading {
      max-width: var(--rm-max);
      margin: 0 auto;
      padding-inline: var(--ngxsmk-space-6);
    }
    .rm-legend {
      max-width: var(--rm-max);
      margin: 0 auto;
      padding: 0 1.5rem;
      display: flex;
      gap: var(--ngxsmk-space-2);
      flex-wrap: wrap;
    }
    .rm-legend__item[aria-pressed='true'] {
      background: var(--brand-accent-soft);
      border-color: var(--brand-accent);
    }
    .rm-legend__item {
      padding: var(--ngxsmk-space-2) var(--ngxsmk-space-3);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-md);
      background: var(--color-bg-card);
      color: var(--color-text-main);
      font: inherit;
      font-size: 0.85rem;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    .rm-legend__dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
    }
    .rm-legend__label {
      font-size: 0.85rem;
      font-weight: 600;
      color: var(--color-text-secondary, #64748b);
      text-transform: capitalize;
    }

    /* ═══════════════ TIMELINE ═══════════════ */
    .rm-timeline {
      max-width: var(--rm-max);
      margin: 0 auto;
      padding: 2.5rem 1.5rem;
      position: relative;
    }
    .rm-timeline__line {
      position: absolute;
      left: calc(1.5rem + 5px);
      top: 2.5rem;
      bottom: 2.5rem;
      width: 2px;
      background: linear-gradient(
        180deg,
        color-mix(in srgb, var(--brand-accent) 40%, transparent),
        rgba(148, 163, 184, 0.2)
      );
    }

    /* ═══════════════ CARD ═══════════════ */
    .rm-card {
      position: relative;
      padding-left: 2.25rem;
      padding-bottom: 2.5rem;
    }
    .rm-card:last-child {
      padding-bottom: 0;
    }
    .rm-card--current .rm-card__head {
      border-color: rgba(245, 158, 11, 0.45);
      box-shadow: 0 8px 24px -6px rgba(245, 158, 11, 0.15);
    }
    .rm-card__dot {
      position: absolute;
      left: 0;
      top: 1rem;
      width: 12px;
      height: 12px;
      border-radius: 50%;
      z-index: 1;
    }

    .rm-card__head {
      border: 1px solid var(--color-border);
      border-radius: var(--radius-xl, 22px);
      padding: 1.5rem;
      background: var(--color-bg-card, #ffffff);
      margin-bottom: 0.85rem;
      box-shadow: 0 4px 14px -4px rgba(0, 0, 0, 0.04);
      transition:
        border-color 0.22s,
        box-shadow 0.22s,
        transform 0.22s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .rm-card__head:hover {
      border-color: color-mix(in srgb, var(--brand-accent) 45%, transparent);
      box-shadow: 0 16px 32px -12px color-mix(in srgb, var(--brand-accent) 18%, transparent);
      transform: translateY(-2px);
    }
    .rm-card__head .traffic-lights {
      margin-bottom: 0.75rem;
    }
    .rm-card__head-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.5rem;
      flex-wrap: wrap;
      margin-bottom: 0.5rem;
    }
    .rm-card__quarter {
      font-family: var(--font-family-display);
      font-size: 0.825rem;
      font-weight: 700;
      color: var(--color-text-secondary, #64748b);
      letter-spacing: 0.05em;
      text-transform: uppercase;
    }
    .rm-card__status {
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
      padding: 0.25rem 0.75rem;
      border-radius: 9999px;
      font-size: 0.75rem;
      font-weight: 700;
      letter-spacing: 0.03em;
    }
    ngxsmk-heading.rm-card__title {
      font-family: var(--font-family-display);
      font-size: 1.25rem;
      font-weight: 700;
      letter-spacing: -0.02em;
      margin: 0 0 0.35rem;
      color: var(--color-text-main, #0f172a);
    }
    .rm-card__desc {
      font-size: 0.9rem;
      color: var(--color-text-secondary, #64748b);
      line-height: 1.6;
      margin: 0;
    }

    /* ═══════════════ ITEMS ═══════════════ */
    .rm-card__items {
      list-style: none;
      margin: 0;
      padding: 0 0 0 0.5rem;
      display: flex;
      flex-direction: column;
      gap: 0.4rem;
    }
    .rm-item {
      display: flex;
      align-items: flex-start;
      gap: 0.75rem;
      padding: 0.5rem 0.75rem;
      border-radius: var(--radius-md, 8px);
      transition: background 0.15s;
    }
    .rm-item:hover {
      background: color-mix(in srgb, var(--brand-accent) 4%, transparent);
    }
    .rm-item--done .rm-item__name {
      color: var(--color-text-secondary, #64748b);
    }
    .rm-item__check {
      flex-shrink: 0;
      width: 20px;
      height: 20px;
      border-radius: 50%;
      border: 1.5px solid;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-top: 0.1rem;
    }
    .rm-item__text {
      display: flex;
      flex-direction: column;
      gap: 0.15rem;
    }
    .rm-item__name {
      font-size: 0.875rem;
      font-weight: 600;
      color: var(--color-text-main, #0f172a);
      line-height: 1.4;
    }
    .rm-item__detail {
      font-size: 0.775rem;
      color: var(--color-text-muted, #94a3b8);
      line-height: 1.5;
    }

    /* ═══════════════ FOOTER CTA ═══════════════ */
    .rm-footer {
      max-width: var(--rm-max);
      margin: 0 auto;
      padding: var(--ngxsmk-space-6, 1.5rem);
      padding-bottom: var(--ngxsmk-space-16, 4rem);
    }
    .rm-footer__card {
      text-align: center;
      padding: var(--ngxsmk-space-10, 2.5rem);
      background: var(--ngxsmk-color-surface, #fff);
      border: 1px solid var(--ngxsmk-color-outline);
      border-radius: var(--ngxsmk-radius-xl, 1rem);
    }
    .rm-footer__icon {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 56px;
      height: 56px;
      border-radius: var(--ngxsmk-radius-lg);
      background: color-mix(in srgb, var(--ngxsmk-color-primary) 10%, transparent);
      color: var(--ngxsmk-color-primary);
      margin-bottom: var(--ngxsmk-space-4, 1rem);
    }
    ngxsmk-heading.rm-footer__title {
      font-family: 'Outfit', var(--ngxsmk-font-sans), system-ui, sans-serif;
      font-size: var(--ngxsmk-text-headline-sm-size, 1.25rem);
      font-weight: 700;
      letter-spacing: -0.02em;
      margin: 0 0 0.5rem;
      color: var(--ngxsmk-color-on-surface);
    }
    .rm-footer__sub {
      font-size: var(--ngxsmk-text-body-md-size, 0.9375rem);
      color: var(--ngxsmk-color-on-surface-variant, #71717a);
      line-height: 1.6;
      margin: 0 0 var(--ngxsmk-space-5, 1.25rem);
      max-width: 28rem;
      margin-left: auto;
      margin-right: auto;
    }

    /* ═══════════════ RESPONSIVE ═══════════════ */
    @media (max-width: 640px) {
      .rm-hero {
        padding: var(--ngxsmk-space-10, 2.5rem) var(--ngxsmk-space-4, 1rem)
          var(--ngxsmk-space-8, 2rem);
      }
      .rm-legend {
        padding-left: var(--ngxsmk-space-4, 1rem);
      }
      .rm-timeline {
        padding-left: var(--ngxsmk-space-4, 1rem);
      }
      .rm-timeline__line {
        left: calc(var(--ngxsmk-space-4, 1rem) + 5px);
      }
      .rm-footer {
        padding-left: var(--ngxsmk-space-4, 1rem);
        padding-right: var(--ngxsmk-space-4, 1rem);
      }
      .rm-hero__stats {
        gap: var(--ngxsmk-space-6, 1.5rem);
      }
    }
  `,
})
export class RoadmapPage implements OnInit {
  private readonly titleService = inject(Title);
  private readonly meta = inject(Meta);

  protected readonly STATUS_META = STATUS_META;

  protected readonly filter = signal<string | null>(null);
  protected readonly visibleMilestones = computed(() =>
    this.milestones.filter((m) => !this.filter() || m.status === this.filter()),
  );

  protected readonly statusEntries = Object.entries(STATUS_META) as [
    string,
    { color: string; bg: string; icon: string },
  ][];

  protected readonly milestones: Milestone[] = [
    {
      quarter: 'Q2 2026',
      title: 'Foundations',
      status: 'shipped',
      description:
        'Core infrastructure and component library shipped. The token engine, 200+ components, and zoneless runtime are live.',
      items: [
        {
          text: 'Universal token engine',
          detail:
            'Runtime HSL theme switching with dark mode, token override hooks, and 60+ design tokens.',
        },
        {
          text: '200+ components shipped',
          detail:
            'Forms, AI interfaces, enterprise grids, charts, overlays, navigation, layout primitives.',
        },
        {
          text: 'Zoneless runtime support',
          detail:
            'Full signal-based reactivity. No Zone.js dependency. Compatible with Angular 17.3–22.',
        },
      ],
    },
    {
      quarter: 'Q3 2026',
      title: 'CLI Tools & Schematics',
      status: 'in-progress',
      description:
        'Developer experience improvements: CLI scaffolding, copy-paste templates, and automated theme setup.',
      items: [
        {
          text: 'Schematic generators for add/update',
          detail:
            'ng add @ngxsmk/core and ng generate ngxsmk:component for scaffolding with theme tokens wired.',
        },
        {
          text: 'Copy-paste installer scripts',
          detail:
            'One-line shell scripts to copy component source directly into your project without a dependency.',
        },
        {
          text: 'Theme preset scaffolding',
          detail:
            'ngxsmk theme init to generate a custom preset file from emerald, sapphire, or custom palettes.',
        },
      ],
    },
    {
      quarter: 'Q4 2026',
      title: 'AI Toolkit Expansion',
      status: 'planned',
      description:
        'Deeper AI integration: guardrails, evaluation tooling, and real-time streaming diffs.',
      items: [
        {
          text: 'MCP server for coding assistants',
          detail:
            'Already shipped in v3.2.0+ (current v3.3.0). Will expand with component generation tools and theme-aware prompts.',
        },
        {
          text: 'Agent guardrails & evaluations',
          detail:
            'Built-in guardrail directives and evaluation harnesses for testing AI-generated UI code.',
        },
        {
          text: 'Streaming token diff viewer',
          detail:
            'Component for rendering LLM streaming output with syntax-highlighted diffs and auto-scroll.',
        },
      ],
    },
    {
      quarter: 'Q1 2027',
      title: 'Enterprise Suite',
      status: 'planned',
      description:
        'Advanced enterprise widgets: virtualized grids, formula engines, and collaborative editing.',
      items: [
        {
          text: 'Data-grid virtualization',
          detail:
            'Windowed rendering for 100k+ rows with sticky headers, column resize, and cell editing.',
        },
        {
          text: 'Spreadsheet formula engine',
          detail: 'Excel-compatible formula parser and evaluator for the spreadsheet component.',
        },
        {
          text: 'Collaborative canvas',
          detail: 'Real-time multiplayer canvas with presence indicators and conflict resolution.',
        },
      ],
    },
  ];

  ngOnInit(): void {
    this.titleService.setTitle('Roadmap — NGXSMK');
    this.meta.updateTag({
      name: 'description',
      content:
        'View the product roadmap for NGXSMK. Explore upcoming components, enterprise tool enhancements, and AI integration plans.',
    });
    this.meta.updateTag({ property: 'og:title', content: 'Roadmap — NGXSMK' });
    this.meta.updateTag({
      property: 'og:description',
      content:
        'View the product roadmap for NGXSMK. Explore upcoming components, enterprise tool enhancements, and AI integration plans.',
    });
  }
}
