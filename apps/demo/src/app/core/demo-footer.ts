import { NgxsmkLink } from '@ngxsmk/core/link';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { APP_VERSION } from './version';

@Component({
  selector: 'demo-footer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgxsmkLink, RouterLink],
  template: `
    <footer class="demo-footer">
      <div class="demo-footer__inner">
        <div class="demo-footer__brand">
          <span class="demo-footer__name">NGXSMK UI Kit</span>
          <span class="demo-footer__meta">
            MIT Licensed · Angular 17.3–22 · Zoneless · v{{ version }}
          </span>
        </div>
        <nav class="demo-footer__links" aria-label="Footer navigation">
          <div>
            <strong>Library</strong>
            <a ngxsmk-link routerLink="/docs">Documentation</a>
            <a ngxsmk-link routerLink="/showcase/explorer">Components</a>
            <a ngxsmk-link routerLink="/api">API reference</a>
            <a ngxsmk-link routerLink="/templates">Templates</a>
          </div>
          <div>
            <strong>Tools</strong>
            <a ngxsmk-link routerLink="/themes">Themes</a>
            <a ngxsmk-link routerLink="/playground">Theme editor</a>
            <a ngxsmk-link routerLink="/playground/component">Component playground</a>
          </div>
          <div>
            <strong>Project</strong>
            <a ngxsmk-link routerLink="/blog">Blog</a>
            <a ngxsmk-link routerLink="/changelog">Changelog</a>
            <a ngxsmk-link routerLink="/roadmap">Roadmap</a>
            <a ngxsmk-link routerLink="/community">Community</a>
            <a ngxsmk-link [external]="true" href="https://github.com/NGXSMK/ngxsmk-ui-kit">
              GitHub ↗
            </a>
          </div>
        </nav>
      </div>
    </footer>
  `,
  styles: `
    .demo-footer {
      border-top: 1px solid var(--color-border);
      background: var(--color-bg-sidebar);
      margin-top: 4rem;
    }

    .demo-footer__inner {
      max-width: var(--max-content-width, 1200px);
      margin: 0 auto;
      padding: 2.5rem 1.25rem;
      display: flex;
      flex-wrap: wrap;
      align-items: flex-start;
      justify-content: space-between;
      gap: 1rem 2rem;
      font-size: 0.82rem;
    }

    .demo-footer__brand {
      display: flex;
      flex-direction: column;
      gap: 0.2rem;
    }

    .demo-footer__name {
      font-weight: 600;
      letter-spacing: -0.015em;
      color: var(--color-text-main);
    }

    .demo-footer__meta {
      font-size: 0.76rem;
      color: var(--color-text-dim);
    }

    .demo-footer__links {
      flex: 1 1 32rem;
      max-width: 46rem;
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: var(--ngxsmk-space-4);
    }

    .demo-footer__links div {
      display: flex;
      flex-direction: column;
      gap: var(--ngxsmk-space-2);
    }

    .demo-footer__links strong {
      color: var(--color-text-main);
    }

    @media (max-width: 480px) {
      .demo-footer__links {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    .demo-footer__links a {
      color: var(--color-text-muted);
      text-decoration: none;
      transition: color 0.14s ease;
    }

    .demo-footer__links a:hover {
      color: var(--color-text-main);
    }
  `,
})
export class DemoFooter {
  protected readonly version = APP_VERSION;
}
