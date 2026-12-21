import { NgxsmkLink } from '@ngxsmk/core/link';
import { NgxsmkSelect } from '@ngxsmk/core/select';
import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import type { ShowcaseExample } from './showcase-example';

@Component({
  selector: 'demo-category-heading',
  standalone: true,
  imports: [NgxsmkLink, NgxsmkSelect, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header>
      <div>
        <div class="trail">
          <a ngxsmk-link routerLink="/showcase/explorer">Components</a>
          <span aria-hidden="true">/</span>
          <span>{{ examples().length }} examples</span>
        </div>
        <ng-content />
      </div>
      <ngxsmk-select
        #picker
        placeholder="Jump to example"
        [options]="choices()"
        (changed)="jump($event); picker.value.set('')"
      />
    </header>
  `,
  styles: `
    header {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(10rem, 26%);
      align-items: end;
      gap: var(--ngxsmk-space-6);
      padding-block-end: var(--ngxsmk-space-6);
      margin-block-end: var(--ngxsmk-space-6);
      border-bottom: 1px solid var(--color-border);
    }
    .trail {
      display: flex;
      gap: var(--ngxsmk-space-2);
      margin-bottom: var(--ngxsmk-space-3);
      font-size: var(--ngxsmk-text-body-sm-size);
      color: var(--color-text-muted);
    }
    a {
      font-weight: 600;
      color: var(--brand-accent);
      text-decoration: none;
    }
    a:hover {
      text-decoration: underline;
    }
    @media (max-width: 720px) {
      header {
        grid-template-columns: minmax(0, 1fr);
        gap: var(--ngxsmk-space-4);
      }
    }
  `,
})
export class CategoryHeading {
  readonly examples = input.required<readonly ShowcaseExample[]>();
  protected readonly choices = computed(() =>
    this.examples().map((example) => ({ value: example.elementId(), label: example.title() })),
  );
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  protected jump(fragment: string): void {
    if (!fragment) return;
    void this.router
      .navigate([], { relativeTo: this.route, fragment, queryParamsHandling: 'preserve' })
      .then(() => {
        const target = document.getElementById(fragment);
        target?.focus({ preventScroll: true });
        target?.scrollIntoView({ block: 'start' });
      });
  }
}
