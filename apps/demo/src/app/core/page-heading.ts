import { NgxsmkText } from '@ngxsmk/core/text';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';

const icons = {
  docs: 'M12 6C8 3 5 3 2 4v15c3-1 6-1 10 2 4-3 7-3 10-2V4c-3-1-6-1-10 2v15',
  api: 'M7 6l-6 6 6 6M17 6l6 6-6 6M14 3l-4 18',
  templates: 'M3 3h18v18H3zM3 9h18M10 9v12',
  themes: 'M3 3h6v15a3 3 0 0 1-6 0zM9 10l6-6 5 5L8 20M14 15h7v6H6M6 17v1',
  playground: 'M3 6h6m4 0h8M3 12h12m4 0h2M3 18h3m4 0h11M9 4h4v4H9zM15 10h4v4h-4zM6 16h4v4H6z',
  community:
    'M15 20v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2M12 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0M16 4a3.5 3.5 0 0 1 0 7m1 3a5 5 0 0 1 5 5v1',
  blog: 'M13 4H4v16h16v-9M9 15l1-4 9-9 3 3-9 9zM16 5l3 3',
  changelog: 'M3 4v6h6M3 10a9 9 0 1 1 1 7M12 7v5l4 2',
  roadmap: 'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16',
};

@Component({
  imports: [NgxsmkText],
  selector: 'demo-page-heading',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header>
      <div class="heading-copy">
        <span class="demo-eyebrow">{{ eyebrow() }}</span>
        <h1>{{ heading() }}</h1>
        <ngxsmk-text variant="inherit" color="inherit"><ng-content /></ngxsmk-text>
        <ng-content select="[actions]" />
      </div>
      <div class="illustration" aria-hidden="true">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.55"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path [attr.d]="icons[icon()]" />
        </svg>
      </div>
    </header>
  `,
  styles: `
    :host {
      display: block;
    }
    header {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(10rem, 26%);
      align-items: center;
      gap: var(--ngxsmk-space-6);
      padding-block: clamp(2rem, 4vw, 3.5rem) var(--ngxsmk-space-8);
      color: var(--color-text-main);
    }
    h1 {
      font: 700 clamp(2rem, 3.6vw, 3rem)/1.08 var(--font-family-display);
      margin: 0;
      letter-spacing: -0.045em;
      text-wrap: balance;
    }
    ngxsmk-text {
      max-width: 62ch;
      margin: var(--ngxsmk-space-3) 0 0;
      color: var(--color-text-muted);
      line-height: 1.6;
      text-wrap: pretty;
    }
    .illustration {
      display: grid;
      place-items: center;
      min-height: 9rem;
      background: radial-gradient(var(--color-border) 1px, transparent 1px) center / 14px 14px;
      color: var(--brand-accent);
    }
    svg {
      width: 5rem;
      padding: var(--ngxsmk-space-4);
      border-radius: var(--radius-xl);
      background: var(--color-bg-card);
      border: 1px solid var(--color-border);
      transform: rotate(6deg);
      box-shadow:
        -7px 7px 0 var(--brand-accent-soft),
        -14px 14px 0 var(--brand-accent-soft),
        var(--shadow-md);
    }
    @media (max-width: 720px) {
      header {
        grid-template-columns: minmax(0, 1fr);
        padding-block: var(--ngxsmk-space-6);
      }
      .illustration {
        display: none;
      }
      ngxsmk-text {
        font-size: var(--ngxsmk-text-body-md-size);
      }
    }
  `,
})
export class PageHeading {
  readonly heading = input.required<string>();
  readonly eyebrow = input.required<string>();
  readonly icon = input.required<keyof typeof icons>();
  protected readonly icons = icons;
}
