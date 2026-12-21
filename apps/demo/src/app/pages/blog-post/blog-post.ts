import { NgxsmkCodeBlock } from '@ngxsmk/core/code-block';
import { NgxsmkAvatar } from '@ngxsmk/core/avatar';
import { NgxsmkLink } from '@ngxsmk/core/link';
import { NgxsmkBadge } from '@ngxsmk/core/badge';
import { NgxsmkText } from '@ngxsmk/core/text';
import {
  Component,
  OnInit,
  signal,
  computed,
  inject,
  ChangeDetectionStrategy,
} from '@angular/core';
import { DatePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Title, Meta } from '@angular/platform-browser';
import { AppNav } from '../../nav/nav';
import { DemoFooter } from '../../core/demo-footer';
import { NgxsmkButton } from '@ngxsmk/core/button';
import { NgxsmkHeading } from '@ngxsmk/core/heading';
import { TranslatePipe } from '@ngx-translate/core';
import { getBlogPost, blogPosts, type BlogPost } from '../blog/blog-data';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'blog-post-page',
  standalone: true,
  imports: [
    NgxsmkCodeBlock,
    NgxsmkAvatar,
    NgxsmkLink,
    NgxsmkBadge,
    NgxsmkText,
    DatePipe,
    RouterLink,
    AppNav,
    DemoFooter,
    NgxsmkButton,
    NgxsmkHeading,
    TranslatePipe,
  ],
  template: `
    <app-nav />

    <main id="main-content" tabindex="-1">
      @if (post(); as p) {
        <article class="bp">
          <!-- ═══════════════ BACK ═══════════════ -->
          <nav class="bp__nav">
            <a ngxsmk-link class="bp__back" routerLink="/blog">
              <svg viewBox="0 0 16 16" fill="none" width="14" height="14">
                <path
                  d="M10 12L6 8l4-4"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
              {{ 'blogPost.backToBlog' | translate }}
            </a>
          </nav>

          <!-- ═══════════════ HEADER ═══════════════ -->
          <header class="bp__header">
            <div class="bp__meta">
              <ngxsmk-badge
                variant="secondary"
                class="bp__tag"
                [style.background]="p.tagColor + '18'"
                [style.color]="p.tagColor"
                >{{ p.tag }}</ngxsmk-badge
              >
              <span class="bp__date">{{ p.date | date: 'MMMM d, yyyy' }}</span>
              <span class="bp__dot">·</span>
              <span class="bp__read">{{ p.readTime }}</span>
            </div>
            <h1 class="bp__title">{{ p.title }}</h1>
            <ngxsmk-text variant="inherit" color="inherit" class="bp__excerpt">{{
              p.excerpt
            }}</ngxsmk-text>
            <div class="bp__author">
              <ngxsmk-avatar size="sm" class="bp__avatar" [name]="p.author" />
              <div class="bp__author-info">
                <span class="bp__author-name">{{ p.author }}</span>
                <span class="bp__author-role"
                  >{{ 'blogPost.ngxsmkTeam' | translate }} ·
                  {{ p.date | date: 'MMM d, yyyy' }}</span
                >
              </div>
            </div>
          </header>

          <!-- ═══════════════ CODE BLOCK (if any) ═══════════════ -->
          @if (p.code) {
            <ngxsmk-code-block [language]="'blogPost.quickStart' | translate" [code]="p.code" />
          }

          <!-- ═══════════════ CONTENT ═══════════════ -->
          <div class="bp__content" [innerHTML]="p.content"></div>

          <!-- ═══════════════ SHARE / NAV ═══════════════ -->
          <footer class="bp__footer">
            <div class="bp__footer-actions">
              <button ngxsmk-button variant="outline" (click)="copyLink()">
                {{ copied() ? ('blogPost.copied' | translate) : ('blogPost.copyLink' | translate) }}
              </button>
            </div>

            <div class="bp__related">
              <ngxsmk-heading level="h3" class="bp__related-title">{{
                'blogPost.moreArticles' | translate
              }}</ngxsmk-heading>
              <div class="bp__related-grid">
                @for (r of relatedPosts(); track r.id) {
                  <a ngxsmk-link class="bp__related-card" [routerLink]="['/blog', r.id]">
                    <ngxsmk-badge
                      variant="secondary"
                      class="bp__related-tag"
                      [style.color]="r.tagColor"
                      >{{ r.tag }}</ngxsmk-badge
                    >
                    <ngxsmk-heading level="h4" class="bp__related-name">{{
                      r.title
                    }}</ngxsmk-heading>
                    <span class="bp__related-read">{{ r.readTime }}</span>
                  </a>
                }
              </div>
            </div>
          </footer>
        </article>
      } @else {
        <div class="bp bp--empty">
          <ngxsmk-heading level="h2">{{ 'blogPost.postNotFound' | translate }}</ngxsmk-heading>
          <ngxsmk-text variant="inherit" color="inherit" class="bp__empty-sub">{{
            'blogPost.postNotFoundDesc' | translate
          }}</ngxsmk-text>
          <a ngxsmk-button routerLink="/blog">{{ 'blogPost.backToBlog' | translate }}</a>
        </div>
      }
    </main>
    <demo-footer />
  `,
  styles: `
    :host {
      display: block;
      background: var(--color-bg-canvas, #f8fafc);

      min-height: calc(100vh - 3.5rem);
    }

    .bp {
      max-width: 800px;
      margin: 0 auto;
      padding: 2.5rem 1.5rem 5rem;
      position: relative;
      z-index: 1;
      font-family: var(--font-body, 'Inter', system-ui, sans-serif);
      color: var(--color-text-main, #0f172a);
    }

    .bp--empty {
      text-align: center;
      padding-top: 8rem;
    }
    .bp__empty-sub {
      font-size: 1rem;
      color: var(--color-text-secondary, #64748b);
      margin: 0.5rem 0 1.5rem;
    }

    /* ──── NAV ──── */
    .bp__nav {
      margin-bottom: 2rem;
    }
    .bp__back {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      font-size: 0.875rem;
      font-weight: 600;
      color: var(--color-text-secondary, #64748b);
      text-decoration: none;
      transition:
        color 0.15s,
        transform 0.15s;
    }
    .bp__back:hover {
      color: var(--brand-accent);
      transform: translateX(-2px);
    }

    /* ──── HEADER ──── */
    .bp__header {
      border-inline-start: var(--ngxsmk-space-1) solid var(--brand-accent);
      padding-inline-start: var(--ngxsmk-space-5);
      margin-bottom: 3rem;
      padding-bottom: 2rem;
      border-bottom: 1px solid var(--color-border);
    }
    .bp__meta {
      display: flex;
      align-items: center;
      gap: 0.6rem;
      flex-wrap: wrap;
      margin-bottom: 1rem;
    }
    .bp__tag {
      padding: 0.2rem 0.65rem;
      border-radius: 9999px;
      font-size: 0.75rem;
      font-weight: 700;
      letter-spacing: 0.02em;
    }
    .bp__date,
    .bp__read {
      font-size: 0.85rem;
      color: var(--color-text-secondary, #64748b);
    }
    .bp__dot {
      color: var(--color-text-muted, #94a3b8);
    }
    .bp__title {
      font-family: var(--font-family-display);
      font-size: clamp(2rem, 4vw, 3.25rem);
      text-wrap: balance;
      font-weight: 650;
      letter-spacing: -0.03em;
      line-height: 1.15;
      margin: 0 0 1rem;
      color: var(--color-text-main, #0f172a);
    }
    .bp__excerpt {
      font-size: 1.125rem;
      color: var(--color-text-secondary, #64748b);
      line-height: 1.6;
      margin: 0 0 1.75rem;
    }
    .bp__author {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }
    .bp__avatar {
      width: 42px;
      height: 42px;
      border-radius: 50%;
      background: var(--brand-accent);
      color: var(--color-bg-page);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.95rem;
      font-weight: 700;
    }
    .bp__author-info {
      display: flex;
      flex-direction: column;
    }
    .bp__author-name {
      font-size: 0.9rem;
      font-weight: 600;
      color: var(--color-text-main, #0f172a);
    }
    .bp__author-role {
      font-size: 0.775rem;
      color: var(--color-text-muted, #94a3b8);
    }

    /* ──── CODE BLOCK ──── */
    ngxsmk-code-block {
      margin-block: var(--ngxsmk-space-6);
    }
    /* ──── CONTENT ──── */

    .bp__footer {
      padding-top: 2.5rem;
      border-top: 1px solid var(--color-border);
    }
    .bp__footer-actions {
      margin-bottom: 3rem;
    }
    ngxsmk-heading.bp__related-title {
      font-family: var(--font-family-display);
      font-size: 1.25rem;
      font-weight: 700;
      letter-spacing: -0.02em;
      margin: 0 0 1.25rem;
      color: var(--color-text-main, #0f172a);
    }
    .bp__related-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(16rem, 100%), 1fr));
      gap: 1.25rem;
    }
    .bp__related-card {
      background: var(--color-bg-card, #ffffff);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-xl, 22px);
      padding: 1.5rem;
      text-decoration: none;
      color: inherit;
      box-shadow: 0 4px 14px -4px rgba(0, 0, 0, 0.04);
      transition:
        box-shadow 0.22s,
        transform 0.22s cubic-bezier(0.16, 1, 0.3, 1),
        border-color 0.22s;
    }
    .bp__related-card:hover {
      box-shadow: 0 16px 32px -12px color-mix(in srgb, var(--brand-accent) 18%, transparent);
      border-color: color-mix(in srgb, var(--brand-accent) 45%, transparent);
      transform: translateY(-2px);
    }
    .bp__related-tag {
      font-size: var(--ngxsmk-text-body-xs-size);
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.06em;
    }
    ngxsmk-heading.bp__related-name {
      font-size: var(--ngxsmk-text-body-md-size);
      font-weight: 700;
      margin: 0.5rem 0 0.35rem;
      color: var(--ngxsmk-color-on-surface);
      line-height: 1.3;
    }
    .bp__related-read {
      font-size: var(--ngxsmk-text-body-xs-size);
      color: var(--ngxsmk-color-on-surface-variant);
    }

    /* ──── RESPONSIVE ──── */
    @media (max-width: 640px) {
      .bp {
        padding: var(--ngxsmk-space-8, 2rem) var(--ngxsmk-space-4, 1rem)
          var(--ngxsmk-space-10, 2.5rem);
      }
    }
  `,
})
export class BlogPostPage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly titleService = inject(Title);
  private readonly meta = inject(Meta);

  protected readonly post = signal<BlogPost | null>(null);
  protected readonly relatedPosts = computed(() =>
    blogPosts.filter((p) => p.id !== this.post()?.id).slice(0, 3),
  );
  protected readonly copied = signal(false);

  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      const post = getBlogPost(params['id']) ?? null;
      this.post.set(post);
      this.copied.set(false);
      if (!post) {
        this.titleService.setTitle('Article unavailable | NGXSMK');
        return;
      }
      const title = post.title + ' | NGXSMK Blog';
      this.titleService.setTitle(title);
      this.meta.updateTag({ name: 'description', content: post.excerpt });
      this.meta.updateTag({ property: 'og:title', content: title });
      this.meta.updateTag({ property: 'og:description', content: post.excerpt });
    });
  }

  async copyLink(): Promise<void> {
    try {
      await navigator.clipboard.writeText(window.location.href);
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2000);
    } catch {
      this.copied.set(false);
    }
  }
}
