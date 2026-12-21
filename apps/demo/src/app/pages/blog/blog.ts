import { NgxsmkAvatar } from '@ngxsmk/core/avatar';
import { NgxsmkLink } from '@ngxsmk/core/link';
import { NgxsmkBadge } from '@ngxsmk/core/badge';
import { NgxsmkText } from '@ngxsmk/core/text';
import {
  Component,
  signal,
  computed,
  OnInit,
  inject,
  ChangeDetectionStrategy,
} from '@angular/core';
import { DatePipe } from '@angular/common';
import { Title, Meta } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { PageHeading } from '../../core/page-heading';
import { AppNav } from '../../nav/nav';
import { DemoFooter } from '../../core/demo-footer';
import { NgxsmkButton } from '@ngxsmk/core/button';
import { NgxsmkHeading } from '@ngxsmk/core/heading';
import { TranslatePipe } from '@ngx-translate/core';
import { blogPosts } from './blog-data';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'blog-page',
  standalone: true,
  imports: [
    NgxsmkAvatar,
    NgxsmkLink,
    NgxsmkBadge,
    NgxsmkText,
    DatePipe,
    RouterLink,
    PageHeading,
    AppNav,
    DemoFooter,
    NgxsmkButton,
    NgxsmkHeading,
    TranslatePipe,
  ],
  template: `
    <app-nav />

    <main id="main-content" tabindex="-1" class="b">
      <!-- ═══════════════ HERO ═══════════════ -->
      <demo-page-heading
        icon="blog"
        heading="Engineering blog"
        eyebrow="{{ posts.length }} articles &middot; {{ categories.length }} topics"
        >{{ 'blog.subtitle' | translate }}</demo-page-heading
      >

      <!-- ═══════════════ CATEGORY FILTER ═══════════════ -->
      <section class="b-filters">
        <button
          ngxsmk-button
          variant="ghost"
          size="sm"
          class="b-filter"
          [attr.aria-pressed]="activeFilter() === 'all'"
          [class.b-filter--active]="activeFilter() === 'all'"
          (click)="activeFilter.set('all')"
        >
          {{ 'blog.all' | translate }}
        </button>
        @for (cat of categories; track cat) {
          <button
            ngxsmk-button
            variant="ghost"
            size="sm"
            class="b-filter"
            [attr.aria-pressed]="activeFilter() === cat"
            [class.b-filter--active]="activeFilter() === cat"
            (click)="activeFilter.set(cat)"
          >
            {{ cat }}
          </button>
        }
      </section>

      <!-- ═══════════════ FEATURED POST ═══════════════ -->
      @if (activeFilter() === 'all' && featuredPost(); as fp) {
        <section class="b-featured">
          <div class="b-featured__badge">
            <svg viewBox="0 0 16 16" fill="none" width="14" height="14">
              <path
                d="M8 1l2.2 4.4L15 6l-3.5 3.4L12 14 8 11.8 4 14l.5-4.6L1 6l4.8-.6z"
                stroke="currentColor"
                stroke-width="1.2"
                stroke-linejoin="round"
              />
            </svg>
            {{ 'blog.featured' | translate }}
          </div>
          <a ngxsmk-link class="b-featured__card" [routerLink]="['/blog', fp.id]">
            <div class="b-featured__content">
              <div class="b-featured__meta">
                <ngxsmk-badge
                  variant="secondary"
                  class="b-featured__tag"
                  [style.background]="fp.tagColor + '18'"
                  [style.color]="fp.tagColor"
                  >{{ fp.tag }}</ngxsmk-badge
                >
                <span class="b-featured__date">{{ fp.date | date: 'MMMM d, yyyy' }}</span>
                <span class="b-featured__dot">·</span>
                <span class="b-featured__read">{{ fp.readTime }}</span>
              </div>
              <ngxsmk-heading level="h2" class="b-featured__title">{{ fp.title }}</ngxsmk-heading>
              <ngxsmk-text variant="inherit" color="inherit" class="b-featured__excerpt">{{
                fp.excerpt
              }}</ngxsmk-text>
              <div class="b-featured__author">
                <ngxsmk-avatar size="sm" class="b-featured__avatar" [name]="fp.author" />
                <div class="b-featured__author-info">
                  <span class="b-featured__author-name">{{ fp.author }}</span>
                  <span class="b-featured__author-role">NGXSMK Team</span>
                </div>
              </div>
            </div>
            @if (fp.code) {
              <div class="b-featured__code">
                <div class="b-featured__code-head">
                  <div class="b-featured__code-dots"><i></i><i></i><i></i></div>
                </div>
                <pre class="b-featured__code-body"><code>{{ fp.code }}</code></pre>
              </div>
            }
          </a>
        </section>
      }

      <!-- ═══════════════ POST GRID ═══════════════ -->
      <section class="b-grid">
        @for (post of filteredPosts(); track post.id; let i = $index) {
          <a
            ngxsmk-link
            class="b-post"
            [class.b-post--wide]="i === 0"
            [style.--post-accent]="post.tagColor"
            [routerLink]="['/blog', post.id]"
          >
            <div class="b-post__head">
              <ngxsmk-badge variant="secondary" class="b-post__tag" [style.color]="post.tagColor">{{
                post.tag
              }}</ngxsmk-badge>
              <span class="b-post__date">{{ post.date | date: 'MMM d' }}</span>
            </div>
            <ngxsmk-heading level="h3" class="b-post__title">{{ post.title }}</ngxsmk-heading>
            <ngxsmk-text variant="inherit" color="inherit" class="b-post__excerpt">{{
              post.excerpt
            }}</ngxsmk-text>
            <div class="b-post__foot">
              <div class="b-post__author-mini">
                <ngxsmk-avatar size="sm" class="b-post__avatar-sm" [name]="post.author" />
                <span class="b-post__author-name">{{ post.author }}</span>
              </div>
              <span class="b-post__read">{{ post.readTime }}</span>
            </div>
          </a>
        }
      </section>

      <!-- ═══════════════ NEWSLETTER CTA ═══════════════ -->
      <section class="b-newsletter">
        <div class="b-newsletter__inner">
          <div class="b-newsletter__icon">
            <svg viewBox="0 0 24 24" fill="none" width="28" height="28">
              <rect
                x="2"
                y="4"
                width="20"
                height="16"
                rx="2"
                stroke="currentColor"
                stroke-width="1.5"
              />
              <path
                d="M22 7l-10 6L2 7"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>
          <ngxsmk-heading level="h2" class="b-newsletter__title"
            >Follow new releases</ngxsmk-heading
          >
          <ngxsmk-text variant="inherit" color="inherit" class="b-newsletter__sub">
            Read the release notes or add the Atom feed to your reader.
          </ngxsmk-text>
          <div class="b-newsletter__form">
            <a ngxsmk-button routerLink="/changelog">Release notes</a>
            <a
              ngxsmk-button
              variant="outline"
              href="https://github.com/NGXSMK/ngxsmk-ui-kit/releases.atom"
              >Atom feed</a
            >
          </div>
        </div>
      </section>

      <!-- ═══════════════ TOPICS ═══════════════ -->
      <section class="b-topics">
        <ngxsmk-heading level="h2" class="b-topics__title">{{
          'blog.topicsTitle' | translate
        }}</ngxsmk-heading>
        <div class="b-topics__grid">
          @for (topic of topicList; track topic.name) {
            <div class="b-topic" [style.--topic-color]="topic.color">
              <span class="b-topic__icon">{{ topic.icon }}</span>
              <ngxsmk-heading level="h3" class="b-topic__name">{{ topic.name }}</ngxsmk-heading>
              <ngxsmk-text variant="inherit" color="inherit" class="b-topic__desc">{{
                topic.desc
              }}</ngxsmk-text>
              <span class="b-topic__count">{{ topic.count }} articles</span>
            </div>
          }
        </div>
      </section>
    </main>
    <demo-footer />
  `,
  styles: `
    :host {
      display: block;
      background: var(--color-bg-canvas, #f8fafc);

      min-height: calc(100vh - 3.5rem);
    }

    .b {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 1.5rem 4rem;
      position: relative;
      z-index: 1;
      font-family: var(--font-body, 'Inter', system-ui, sans-serif);
      color: var(--color-text-main, #0f172a);
    }

    /* ──── HERO ──── */
    .b-filters {
      display: flex;
      justify-content: flex-start;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin-bottom: 2.5rem;
    }
    .b-filter {
      font-family: inherit;
      font-size: 0.85rem;
      font-weight: 500;
      padding: 0.45rem 1.1rem;
      border-radius: 9999px;
      border: 1px solid var(--color-border);
      background: var(--color-bg-card, #ffffff);
      color: var(--color-text-secondary, #64748b);
      cursor: pointer;
      transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
    }
    .b-filter:hover {
      color: var(--brand-accent);
      border-color: color-mix(in srgb, var(--brand-accent) 40%, transparent);
      transform: translateY(-1px);
    }
    .b-filter--active {
      background: var(--brand-accent-soft);
      color: var(--brand-accent);
      border-color: color-mix(in srgb, var(--brand-accent) 45%, transparent);
      font-weight: 600;
      box-shadow: 0 4px 12px -2px color-mix(in srgb, var(--brand-accent) 15%, transparent);
    }

    /* ──── FEATURED ──── */
    .b-featured {
      margin-bottom: 3.5rem;
    }
    .b-featured__badge {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      font-size: 0.75rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: #f59e0b;
      margin-bottom: 0.75rem;
    }
    .b-featured__card {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      background: var(--color-bg-card, #ffffff);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-xl, 22px);
      overflow: hidden;
      box-shadow: 0 4px 16px -4px rgba(0, 0, 0, 0.04);
      text-decoration: none;
      color: inherit;
      transition:
        box-shadow 0.22s,
        transform 0.22s cubic-bezier(0.16, 1, 0.3, 1),
        border-color 0.22s;
    }
    .b-featured__card:hover {
      box-shadow: 0 20px 40px -12px color-mix(in srgb, var(--brand-accent) 20%, transparent);
      border-color: color-mix(in srgb, var(--brand-accent) 45%, transparent);
      transform: translateY(-3px);
    }
    @media (max-width: 860px) {
      .b-featured__card {
        grid-template-columns: minmax(0, 1fr);
      }
    }
    .b-featured__content {
      padding: 2.25rem;
      display: flex;
      flex-direction: column;
    }
    .b-featured__content .traffic-lights {
      margin-bottom: 1rem;
    }
    .b-featured__meta {
      display: flex;
      align-items: center;
      gap: 0.6rem;
      flex-wrap: wrap;
      margin-bottom: 1rem;
    }
    .b-featured__tag {
      padding: 0.2rem 0.6rem;
      border-radius: 9999px;
      font-size: 0.72rem;
      font-weight: 700;
      letter-spacing: 0.02em;
    }
    .b-featured__date,
    .b-featured__read {
      font-size: 0.85rem;
      color: var(--color-text-secondary, #64748b);
    }
    .b-featured__dot {
      color: var(--color-text-muted, #94a3b8);
    }
    ngxsmk-heading.b-featured__title {
      font-family: var(--font-family-display);
      font-size: 1.5rem;
      font-weight: 700;
      letter-spacing: -0.02em;
      margin: 0 0 0.75rem;
      color: var(--color-text-main, #0f172a);
      line-height: 1.3;
    }
    .b-featured__excerpt {
      font-size: 0.95rem;
      color: var(--color-text-secondary, #64748b);
      line-height: 1.65;
      margin: 0 0 1.75rem;
    }
    .b-featured__author {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      margin-top: auto;
    }
    .b-featured__avatar {
      width: 38px;
      height: 38px;
      border-radius: 50%;
      background: var(--brand-accent);
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.9rem;
      font-weight: 700;
    }
    .b-featured__author-info {
      display: flex;
      flex-direction: column;
    }
    .b-featured__author-name {
      font-size: 0.875rem;
      font-weight: 600;
      color: var(--color-text-main, #0f172a);
    }
    .b-featured__author-role {
      font-size: 0.75rem;
      color: var(--color-text-muted, #94a3b8);
    }
    .b-featured__code {
      background: #0b0f19;
      display: flex;
      flex-direction: column;
      border-left: 1px solid rgba(255, 255, 255, 0.08);
    }
    .b-featured__code-head {
      padding: 0.75rem 1rem;
      border-bottom: 1px solid rgba(255, 255, 255, 0.06);
    }
    .b-featured__code-dots {
      display: flex;
      gap: 6px;
    }
    .b-featured__code-dots i {
      width: 9px;
      height: 9px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.2);
    }
    .b-featured__code-dots i:first-child {
      background: #ef4444;
    }
    .b-featured__code-dots i:nth-child(2) {
      background: #f59e0b;
    }
    .b-featured__code-dots i:nth-child(3) {
      background: #10b981;
    }
    .b-featured__code-body {
      flex: 1;
      padding: 1.5rem 1.25rem;
      margin: 0;
      overflow: auto;
    }
    .b-featured__code-body code {
      font-family: var(--font-mono, 'JetBrains Mono', monospace);
      font-size: 0.85rem;
      color: rgba(255, 255, 255, 0.9);
      line-height: 1.7;
    }

    /* ──── POST GRID ──── */
    .b-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 1.25rem;
      margin-bottom: 3.5rem;
    }
    @media (max-width: 900px) {
      .b-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }
    @media (max-width: 600px) {
      .b-grid {
        grid-template-columns: minmax(0, 1fr);
      }
    }
    .b-post {
      background: var(--color-bg-card, #ffffff);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-xl, 22px);
      padding: 1.5rem;
      display: flex;
      flex-direction: column;
      text-decoration: none;
      color: inherit;
      box-shadow: 0 4px 14px -4px rgba(0, 0, 0, 0.04);
      transition:
        box-shadow 0.22s,
        transform 0.22s cubic-bezier(0.16, 1, 0.3, 1),
        border-color 0.22s;
    }
    .b-post:hover {
      box-shadow: 0 16px 32px -12px color-mix(in srgb, var(--brand-accent) 18%, transparent);
      border-color: color-mix(in srgb, var(--brand-accent) 45%, transparent);
      transform: translateY(-3px);
    }
    .b-post .traffic-lights {
      margin-bottom: 0.85rem;
    }
    .b-post--wide {
      grid-column: span 2;
    }
    @media (max-width: 900px) {
      .b-post--wide {
        grid-column: span 1;
      }
    }
    .b-post__head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 0.75rem;
    }
    .b-post__tag {
      font-size: 0.72rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      padding: 0.15rem 0.5rem;
      border-radius: 9999px;
      background: color-mix(in srgb, var(--brand-accent) 8%, transparent);
    }
    .b-post__date {
      font-size: 0.75rem;
      color: var(--color-text-muted, #94a3b8);
    }
    ngxsmk-heading.b-post__title {
      font-family: var(--font-family-display);
      font-size: 1.15rem;
      font-weight: 700;
      margin: 0 0 0.5rem;
      color: var(--color-text-main, #0f172a);
      line-height: 1.35;
    }
    .b-post__excerpt {
      font-size: 0.875rem;
      color: var(--color-text-secondary, #64748b);
      line-height: 1.6;
      margin: 0 0 1.25rem;
      flex: 1;
    }
    .b-post__foot {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-top: 0.85rem;
      border-top: 1px solid var(--color-border);
    }
    .b-post__author-mini {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    .b-post__avatar-sm {
      width: 26px;
      height: 26px;
      border-radius: 50%;
      background: var(--brand-accent);
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.75rem;
      font-weight: 700;
    }
    .b-post__author-name {
      font-size: 0.825rem;
      font-weight: 600;
      color: var(--color-text-main, #0f172a);
    }
    .b-post__read {
      font-size: 0.75rem;
      color: var(--color-text-muted, #94a3b8);
    }

    /* ──── NEWSLETTER ──── */
    .b-newsletter {
      margin-bottom: 3.5rem;
    }
    .b-newsletter__inner {
      background: var(--brand-accent-soft), var(--color-bg-card, #ffffff);
      border: 1px solid color-mix(in srgb, var(--brand-accent) 30%, transparent);
      border-radius: var(--radius-xl, 22px);
      padding: 3.5rem 2rem;
      text-align: center;
      box-shadow: 0 8px 30px -10px color-mix(in srgb, var(--brand-accent) 15%, transparent);
    }
    .b-newsletter__icon {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 56px;
      height: 56px;
      border-radius: var(--radius-lg);
      background: color-mix(in srgb, var(--brand-accent) 10%, transparent);
      color: var(--brand-accent);
      margin-bottom: 1.25rem;
    }
    ngxsmk-heading.b-newsletter__title {
      font-family: var(--font-family-display);
      font-size: 1.5rem;
      font-weight: 700;
      letter-spacing: -0.02em;
      margin: 0 0 0.75rem;
      color: var(--color-text-main, #0f172a);
    }
    .b-newsletter__sub {
      font-size: 0.95rem;
      color: var(--color-text-secondary, #64748b);
      line-height: 1.6;
      margin: 0 auto 1.75rem;
      max-width: 480px;
    }
    .b-newsletter__form {
      display: flex;
      justify-content: center;
      gap: 0.75rem;
      max-width: 440px;
      margin: 0 auto 1rem;
    }
    .b-topics {
      margin-bottom: 2rem;
    }
    ngxsmk-heading.b-topics__title {
      font-family: 'Outfit', var(--ngxsmk-font-sans), system-ui, sans-serif;
      font-size: var(--ngxsmk-text-headline-sm-size);
      font-weight: 700;
      letter-spacing: -0.02em;
      margin: 0 0 1.5rem;
      color: var(--ngxsmk-color-on-surface);
    }
    .b-topics__grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(14rem, 100%), 1fr));
      gap: var(--ngxsmk-space-4);
    }
    .b-topic {
      background: var(--ngxsmk-color-surface);
      border: 1px solid var(--ngxsmk-color-outline);
      border-radius: var(--ngxsmk-radius-lg);
      padding: 1.5rem;
      transition:
        box-shadow 0.2s,
        transform 0.2s;
    }
    .b-topic:hover {
      box-shadow: var(--ngxsmk-shadow-md);
      transform: translateY(-1px);
    }
    .b-topic__icon {
      font-size: 1.5rem;
    }
    ngxsmk-heading.b-topic__name {
      font-size: var(--ngxsmk-text-body-lg-size);
      font-weight: 700;
      margin: 0.5rem 0 0.35rem;
      color: var(--topic-color, var(--ngxsmk-color-on-surface));
    }
    .b-topic__desc {
      font-size: var(--ngxsmk-text-body-sm-size);
      color: var(--ngxsmk-color-on-surface-variant);
      line-height: 1.55;
      margin: 0 0 0.75rem;
    }
    .b-topic__count {
      font-size: var(--ngxsmk-text-body-xs-size);
      font-weight: 600;
      color: var(--topic-color, var(--ngxsmk-color-primary));
    }

    /* ──── RESPONSIVE ──── */
    @media (max-width: 768px) {
      .b {
        padding: 0 var(--ngxsmk-space-4, 1rem) var(--ngxsmk-space-10, 2.5rem);
      }
      .b-featured__card {
        grid-template-columns: minmax(0, 1fr);
      }
      .b-featured__code {
        display: none;
      }
      .b-grid {
        grid-template-columns: minmax(0, 1fr);
      }
      .b-post--wide {
        grid-column: span 1;
      }
      .b-newsletter__form {
        flex-direction: column;
      }
    }
  `,
})
export class BlogPage implements OnInit {
  private readonly titleService = inject(Title);
  private readonly meta = inject(Meta);

  protected readonly activeFilter = signal('all');
  protected readonly categories = ['Announcement', 'Theming', 'AI', 'Enterprise'];
  protected readonly posts = blogPosts;

  protected readonly topicList = [
    {
      name: 'Announcements',
      icon: '📢',
      desc: 'Major releases, breaking changes, and ecosystem updates.',
      color: 'var(--brand-accent)',
      count: 2,
    },
    {
      name: 'Theming',
      icon: '🎨',
      desc: 'Design tokens, CSS variables, Tailwind presets, and dark mode.',
      color: '#10b981',
      count: 2,
    },
    {
      name: 'AI',
      icon: '✦',
      desc: 'Chat UIs, streaming, tool calls, reasoning timelines, and MCP.',
      color: '#0891b2',
      count: 1,
    },
    {
      name: 'Enterprise',
      icon: '🏢',
      desc: 'Kanban, spreadsheet, scheduler, and workflow components.',
      color: '#ef4444',
      count: 1,
    },
  ];

  protected readonly featuredPost = computed(
    () => this.posts.find((p) => p.featured) ?? this.posts[0],
  );

  protected readonly filteredPosts = computed(() => {
    const filter = this.activeFilter();
    const featured = this.featuredPost();
    const rest = this.posts.filter((p) => p.id !== featured.id);
    if (filter === 'all') return rest;
    return this.posts.filter((p) => p.tag === filter);
  });

  ngOnInit(): void {
    this.titleService.setTitle('Blog — NGXSMK | Angular UI Kit Updates & Guides');
    this.meta.updateTag({
      name: 'description',
      content:
        'Technical deep-dives, release announcements, and guides for building production UIs with NGXSMK signal-native Angular components.',
    });
    this.meta.updateTag({
      property: 'og:title',
      content: 'Blog — NGXSMK | Angular UI Kit Updates & Guides',
    });
    this.meta.updateTag({
      property: 'og:description',
      content:
        'Technical deep-dives, release announcements, and guides for building production UIs with NGXSMK signal-native Angular components.',
    });
  }
}
