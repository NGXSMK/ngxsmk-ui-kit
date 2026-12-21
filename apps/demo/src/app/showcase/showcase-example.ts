import { NgxsmkTableRow, NgxsmkTableHeaderCell, NgxsmkTableCell } from '@ngxsmk/core/table-cell';
import { NgxsmkCopyToClipboard } from '@ngxsmk/core/copy-to-clipboard';
import { NgxsmkButtonGroup } from '@ngxsmk/core/button-group';
import { NgxsmkHeading } from '@ngxsmk/core/heading';
import { NgxsmkButton } from '@ngxsmk/core/button';
import { NgxsmkCode } from '@ngxsmk/core/code';
import { NgxsmkText } from '@ngxsmk/core/text';
import { NgxsmkBadge } from '@ngxsmk/core/badge';
import {
  Component,
  computed,
  input,
  signal,
  Type,
  type WritableSignal,
  reflectComponentType,
  ChangeDetectionStrategy,
} from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { RouterLink } from '@angular/router';

type ApiPanel = 'code' | 'api' | 'customize';

/**
 * Reusable showcase block: a titled, described live demo of a single
 * component (or small group of related components) with an optional
 * collapsible code snippet. Used by every category page so the whole
 * demo stays consistent.
 */
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'showcase-example',
  standalone: true,
  imports: [
    NgxsmkTableRow,
    NgxsmkTableHeaderCell,
    NgxsmkTableCell,
    RouterLink,
    NgxsmkCopyToClipboard,
    NgxsmkButtonGroup,
    NgxsmkHeading,
    NgxsmkButton,
    NgxsmkCode,
    NgxsmkText,
    NgxsmkBadge,
    TranslatePipe,
  ],
  host: {
    '[attr.id]': 'elementId()',
    tabindex: '-1',
  },
  template: `
    <div class="ngxsmk-sc-ex">
      <div class="ngxsmk-sc-ex__head">
        <div class="ngxsmk-sc-ex__heading">
          <div class="ngxsmk-sc-ex__title-row">
            <ngxsmk-heading level="h3" class="ngxsmk-sc-ex__title">{{ title() }}</ngxsmk-heading>
            @if (displaySelector()) {
              <button
                ngxsmk-button
                variant="ghost"
                size="sm"
                type="button"
                class="ngxsmk-sc-ex__selector-pill"
                [ngxsmkCopyToClipboard]="displaySelector()"
                (copied)="showCopied(copiedSelector)"
                [title]="
                  copiedSelector()
                    ? ('showcaseExample.copied' | translate)
                    : 'Click to copy selector'
                "
                [attr.aria-label]="'Copy selector ' + displaySelector()"
              >
                <code ngxsmk-code>{{ displaySelector() }}</code>
                @if (copiedSelector()) {
                  <span class="ngxsmk-sc-ex__selector-copied">
                    <svg
                      width="10"
                      height="10"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="3"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {{ 'showcaseExample.copied' | translate }}
                  </span>
                } @else {
                  <svg
                    class="ngxsmk-sc-ex__selector-icon"
                    width="11"
                    height="11"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                  >
                    <rect x="9" y="9" width="13" height="13" rx="2" />
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                  </svg>
                }
              </button>
            }
          </div>
          @if (description()) {
            <ngxsmk-text variant="inherit" color="inherit" class="ngxsmk-sc-ex__desc">{{
              description()
            }}</ngxsmk-text>
          }
        </div>
        <div
          ngxsmkButtonGroup
          class="ngxsmk-sc-ex__viewports"
          role="group"
          aria-label="Preview viewport size"
        >
          <button
            ngxsmk-button
            variant="ghost"
            size="sm"
            iconOnly
            type="button"
            class="ngxsmk-sc-ex__vp-btn"
            [class.ngxsmk-sc-ex__vp-btn--active]="viewport() === 'full'"
            [attr.aria-pressed]="viewport() === 'full'"
            (click)="viewport.set('full')"
            title="Desktop (100%)"
            aria-label="Desktop viewport"
          >
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <rect x="2" y="3" width="20" height="14" rx="2" />
              <line x1="8" y1="21" x2="16" y2="21" />
              <line x1="12" y1="17" x2="12" y2="21" />
            </svg>
          </button>
          <button
            ngxsmk-button
            variant="ghost"
            size="sm"
            iconOnly
            type="button"
            class="ngxsmk-sc-ex__vp-btn"
            [class.ngxsmk-sc-ex__vp-btn--active]="viewport() === 'tablet'"
            [attr.aria-pressed]="viewport() === 'tablet'"
            (click)="viewport.set('tablet')"
            title="Tablet (768px)"
            aria-label="Tablet viewport"
          >
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <rect x="4" y="2" width="16" height="20" rx="2" />
              <line x1="12" y1="18" x2="12.01" y2="18" />
            </svg>
          </button>
          <button
            ngxsmk-button
            variant="ghost"
            size="sm"
            iconOnly
            type="button"
            class="ngxsmk-sc-ex__vp-btn"
            [class.ngxsmk-sc-ex__vp-btn--active]="viewport() === 'mobile'"
            [attr.aria-pressed]="viewport() === 'mobile'"
            (click)="viewport.set('mobile')"
            title="Mobile (380px)"
            aria-label="Mobile viewport"
          >
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <rect x="6" y="2" width="12" height="20" rx="2" />
              <line x1="12" y1="18" x2="12.01" y2="18" />
            </svg>
          </button>
        </div>
      </div>

      <div class="ngxsmk-sc-ex__preview" [attr.data-viewport]="viewport()">
        <div
          class="ngxsmk-sc-ex__preview-content"
          [class.ngxsmk-sc-ex__preview-content--tablet]="viewport() === 'tablet'"
          [class.ngxsmk-sc-ex__preview-content--mobile]="viewport() === 'mobile'"
        >
          <ng-content />
        </div>
      </div>

      <div class="ngxsmk-sc-ex__actions">
        @if (code()) {
          <button
            ngxsmk-button
            variant="ghost"
            size="sm"
            class="ngxsmk-sc-ex__tab"
            type="button"
            [class.ngxsmk-sc-ex__tab--active]="panel() === 'code'"
            [attr.aria-expanded]="panel() === 'code'"
            (click)="toggle('code')"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <polyline points="16 18 22 12 16 6" />
              <polyline points="8 6 2 12 8 18" />
            </svg>
            {{ 'showcaseExample.code' | translate }}
          </button>
        }
        @if (component()) {
          <button
            ngxsmk-button
            variant="ghost"
            size="sm"
            class="ngxsmk-sc-ex__tab"
            type="button"
            [class.ngxsmk-sc-ex__tab--active]="panel() === 'api'"
            [attr.aria-expanded]="panel() === 'api'"
            (click)="toggle('api')"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
              <polyline points="10 9 9 9 8 9" />
            </svg>
            {{ 'showcaseExample.api' | translate }}
          </button>
        }
        @if (customize()) {
          <button
            ngxsmk-button
            variant="ghost"
            size="sm"
            class="ngxsmk-sc-ex__tab"
            type="button"
            [class.ngxsmk-sc-ex__tab--active]="panel() === 'customize'"
            [attr.aria-expanded]="panel() === 'customize'"
            (click)="toggle('customize')"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <circle cx="12" cy="12" r="3" />
              <path
                d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"
              />
            </svg>
            {{ 'showcaseExample.customize' | translate }}
          </button>
        }
        @if (code()) {
          <button
            ngxsmk-button
            variant="ghost"
            size="sm"
            class="ngxsmk-sc-ex__tab ngxsmk-sc-ex__tab--stackblitz"
            type="button"
            (click)="openStackBlitz()"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
            StackBlitz
          </button>
        }
        @if (code()) {
          <button
            ngxsmk-button
            variant="ghost"
            size="sm"
            class="ngxsmk-sc-ex__copy-btn"
            type="button"
            [ngxsmkCopyToClipboard]="code()"
            (copied)="showCopied(copiedPreview)"
            [attr.aria-label]="'showcaseExample.copy' | translate"
          >
            @if (copiedPreview()) {
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
              {{ 'showcaseExample.copied' | translate }}
            } @else {
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <rect x="9" y="9" width="13" height="13" rx="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
              {{ 'showcaseExample.copyCode' | translate }}
            }
          </button>
        }
      </div>

      @if (panel() === 'code' && code()) {
        <div class="ngxsmk-sc-ex__code-wrap">
          <div class="ngxsmk-sc-ex__code-header">
            <div class="ngxsmk-sc-ex__code-tag">
              <span class="ngxsmk-sc-ex__code-dot"></span>
              <span>ANGULAR COMPONENT TEMPLATE</span>
            </div>
            <button
              ngxsmk-button
              variant="ghost"
              size="sm"
              class="ngxsmk-sc-ex__code-copy"
              type="button"
              [ngxsmkCopyToClipboard]="code()"
              (copied)="showCopied(copiedCode)"
              [attr.aria-label]="'showcaseExample.copyCode' | translate"
            >
              @if (copiedCode()) {
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                {{ 'showcaseExample.copied' | translate }}
              } @else {
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <rect x="9" y="9" width="13" height="13" rx="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
                {{ 'showcaseExample.copyCode' | translate }}
              }
            </button>
          </div>
          <pre class="ngxsmk-sc-ex__code"><code>{{ code() }}</code></pre>
        </div>
      }

      @if (panel() === 'api' && component()) {
        <div class="ngxsmk-sc-ex__api">
          @if (apiSelector() ?? metadata()?.selector; as selector) {
            <a
              class="ngxsmk-sc-ex__api-link"
              [routerLink]="['/api']"
              [queryParams]="{ q: selector }"
              >{{ 'api.title' | translate }} →</a
            >
          }
          @if (inputs().length) {
            <ngxsmk-heading level="h4" class="ngxsmk-sc-ex__api-title">
              <span class="ngxsmk-sc-ex__api-dot"></span>
              {{ 'showcaseExample.inputsProperties' | translate }}
            </ngxsmk-heading>
            <div class="ngxsmk-sc-ex__table-wrap">
              <table class="ngxsmk-sc-ex__table">
                <thead>
                  <tr ngxsmkTableRow>
                    <th ngxsmkTableHeaderCell>{{ 'showcaseExample.thProperty' | translate }}</th>
                    <th ngxsmkTableHeaderCell>{{ 'showcaseExample.thAttribute' | translate }}</th>
                    <th ngxsmkTableHeaderCell>{{ 'showcaseExample.thKind' | translate }}</th>
                  </tr>
                </thead>
                <tbody>
                  @for (i of inputs(); track i.propName) {
                    <tr ngxsmkTableRow>
                      <td ngxsmkTableCell>
                        <code ngxsmk-code>{{ i.propName }}</code>
                      </td>
                      <td ngxsmkTableCell>
                        <code ngxsmk-code>{{ i.templateName }}</code>
                      </td>
                      <td ngxsmkTableCell>
                        <ngxsmk-badge
                          variant="secondary"
                          class="ngxsmk-sc-ex__badge"
                          [class.ngxsmk-sc-ex__badge--model]="isModel(i.propName)"
                          [class.ngxsmk-sc-ex__badge--signal]="i.isSignal && !isModel(i.propName)"
                        >
                          {{
                            isModel(i.propName)
                              ? ('showcaseExample.twoWay' | translate)
                              : i.isSignal
                                ? ('showcaseExample.signal' | translate)
                                : ('showcaseExample.regular' | translate)
                          }}
                        </ngxsmk-badge>
                      </td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          }
          @if (outputs().length) {
            <ngxsmk-heading level="h4" class="ngxsmk-sc-ex__api-title">
              <span class="ngxsmk-sc-ex__api-dot ngxsmk-sc-ex__api-dot--amber"></span>
              {{ 'showcaseExample.outputsEvents' | translate }}
            </ngxsmk-heading>
            <div class="ngxsmk-sc-ex__table-wrap">
              <table class="ngxsmk-sc-ex__table">
                <thead>
                  <tr ngxsmkTableRow>
                    <th ngxsmkTableHeaderCell>{{ 'showcaseExample.thProperty' | translate }}</th>
                    <th ngxsmkTableHeaderCell>{{ 'showcaseExample.thEvent' | translate }}</th>
                    <th ngxsmkTableHeaderCell>{{ 'showcaseExample.thKind' | translate }}</th>
                  </tr>
                </thead>
                <tbody>
                  @for (o of outputs(); track o.propName) {
                    <tr ngxsmkTableRow>
                      <td ngxsmkTableCell>
                        <code ngxsmk-code>{{ o.propName }}</code>
                      </td>
                      <td ngxsmkTableCell>
                        <code ngxsmk-code>{{ o.templateName }}</code>
                      </td>
                      <td ngxsmkTableCell>
                        <ngxsmk-badge
                          variant="secondary"
                          class="ngxsmk-sc-ex__badge ngxsmk-sc-ex__badge--event"
                        >
                          event
                        </ngxsmk-badge>
                      </td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          }
          <ngxsmk-text variant="inherit" color="inherit" class="ngxsmk-sc-ex__api-note">
            Customize through design tokens — override the component's
            <code ngxsmk-code>--ngxsmk-*</code>
            variables on the host element or at the theme level. Switch to the
            <strong>Customize</strong> tab for a concrete snippet.
          </ngxsmk-text>
        </div>
      }

      @if (panel() === 'customize' && customize()) {
        <div class="ngxsmk-sc-ex__code-wrap">
          <div class="ngxsmk-sc-ex__code-header">
            <div class="ngxsmk-sc-ex__code-tag">
              <span class="ngxsmk-sc-ex__code-dot ngxsmk-sc-ex__code-dot--amber"></span>
              <span>DESIGN TOKEN CSS OVERRIDE</span>
            </div>
          </div>
          <pre class="ngxsmk-sc-ex__code"><code>{{ customize() }}</code></pre>
        </div>
      }
    </div>
  `,
  styles: `
    :host {
      display: block;
      min-inline-size: 0;
      scroll-margin-top: calc(var(--header-height, 56px) + 1.25rem);
    }

    .ngxsmk-sc-ex {
      margin-bottom: var(--ngxsmk-space-8);
      box-shadow: var(--ngxsmk-card-shadow);
      border: 1px solid var(--color-border);
      border-radius: var(--ngxsmk-radius-xl);
      background: var(--color-bg-card);
      overflow: hidden;
    }

    .ngxsmk-sc-ex__head {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 1rem;
      padding: 1.1rem 1.25rem;
      border-bottom: 1px solid var(--color-border);
      background: var(--color-bg-card);
      flex-wrap: wrap;
    }

    .ngxsmk-sc-ex__heading {
      display: flex;
      flex-direction: column;
      gap: 0.3rem;
      min-width: 0;
      flex: 1;
      overflow-wrap: anywhere;
    }

    .ngxsmk-sc-ex__title-row {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 0.6rem;
    }

    ngxsmk-heading.ngxsmk-sc-ex__title {
      margin: 0;
      font-size: var(--ngxsmk-text-title-md-size);
      font-weight: 600;
      letter-spacing: -0.02em;
      color: var(--color-text-main);
    }

    .ngxsmk-sc-ex__selector-pill {
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
      max-width: 100%;
      min-height: var(--ngxsmk-control-height-sm);
      padding: var(--ngxsmk-space-1) var(--ngxsmk-space-2);
      border-radius: 5px;
      border: 1px solid var(--color-border);
      background: var(--color-bg-sidebar);
      color: var(--color-text-muted);
      font-family: var(--font-family-mono);
      font-size: 0.72rem;
      cursor: pointer;
      transition:
        border-color var(--ngxsmk-duration-fast) ease,
        color var(--ngxsmk-duration-fast) ease;
    }

    .ngxsmk-sc-ex__selector-pill:hover {
      border-color: var(--color-border-light);
      color: var(--color-text-main);
    }

    .ngxsmk-sc-ex__selector-copied {
      display: inline-flex;
      align-items: center;
      gap: 0.2rem;
      color: var(--brand-accent);
      font-family: var(--font-family-body);
      font-weight: 600;
      font-size: 0.68rem;
    }

    .ngxsmk-sc-ex__selector-icon {
      opacity: 0.65;
    }

    .ngxsmk-sc-ex__desc {
      margin: 0;
      max-width: 70ch;
      font-size: var(--ngxsmk-text-body-md-size);
      line-height: 1.5;
      color: var(--color-text-muted);
    }

    .ngxsmk-sc-ex__viewports {
      display: inline-flex;
      align-items: center;
      padding: 2px;
      border-radius: 7px;
      border: 1px solid var(--color-border);
      background: var(--color-bg-sidebar);
      gap: 2px;
      flex-shrink: 0;
    }

    .ngxsmk-sc-ex__vp-btn {
      width: var(--ngxsmk-control-height);
      height: var(--ngxsmk-control-height-sm);
      border-radius: 5px;
      border: none;
      background: transparent;
      color: var(--color-text-dim);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition:
        background-color var(--ngxsmk-duration-fast) ease,
        color var(--ngxsmk-duration-fast) ease;
    }

    .ngxsmk-sc-ex__vp-btn:hover {
      color: var(--color-text-main);
    }

    .ngxsmk-sc-ex__vp-btn--active {
      background: var(--color-bg-card);
      color: var(--ngxsmk-color-primary);
      box-shadow: var(--ngxsmk-shadow-sm);
    }

    .ngxsmk-sc-ex__preview {
      padding: var(--ngxsmk-space-8) var(--ngxsmk-space-6);
      background: var(--ngxsmk-color-background);
      min-block-size: calc(3 * var(--ngxsmk-control-height));
      align-items: center;
      display: flex;
      justify-content: center;
      overflow-x: auto;
    }

    .ngxsmk-sc-ex__preview-content {
      width: 100%;
      min-width: 0;
      box-sizing: border-box;
      transition: max-width var(--ngxsmk-duration-normal) var(--ngxsmk-ease-out);
    }

    .ngxsmk-sc-ex__preview-content--tablet {
      max-width: 768px;
      padding: 1rem;
      border-radius: var(--radius-md);
      border: 1px solid var(--ngxsmk-color-outline);
      background: var(--ngxsmk-color-surface);
      box-shadow: var(--ngxsmk-shadow-md);
    }

    .ngxsmk-sc-ex__preview-content--mobile {
      max-width: 380px;
      padding: 1rem;
      border-radius: var(--radius-md);
      border: 1px solid var(--ngxsmk-color-outline);
      background: var(--ngxsmk-color-surface);
      box-shadow: var(--ngxsmk-shadow-md);
    }

    .ngxsmk-sc-ex__actions {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 0.3rem;
      padding: 0.5rem 0.9rem;
      border-top: 1px solid var(--color-border);
      background: var(--color-bg-card);
    }

    .ngxsmk-sc-ex__tab {
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
      min-height: var(--ngxsmk-control-height-sm);
      padding: var(--ngxsmk-space-1) var(--ngxsmk-space-3);
      border-radius: 6px;
      border: 1px solid transparent;
      background: transparent;
      color: var(--color-text-muted);
      font-family: inherit;
      font-size: 0.78rem;
      font-weight: 500;
      cursor: pointer;
      transition:
        background-color var(--ngxsmk-duration-fast) ease,
        color var(--ngxsmk-duration-fast) ease,
        border-color var(--ngxsmk-duration-fast) ease;
    }

    .ngxsmk-sc-ex__tab:hover {
      background: var(--color-bg-elevated);
      color: var(--color-text-main);
    }

    .ngxsmk-sc-ex__tab--active {
      background: var(--ngxsmk-color-surface-active);
      border-color: var(--ngxsmk-color-outline);
      color: var(--ngxsmk-color-primary);
      font-weight: 600;
    }

    .ngxsmk-sc-ex__copy-btn {
      margin-left: auto;
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
      padding: 0.3rem 0.65rem;
      border-radius: 6px;
      border: 1px solid var(--color-border);
      background: var(--color-bg-sidebar);
      color: var(--color-text-main);
      font-family: inherit;
      font-size: 0.75rem;
      font-weight: 500;
      cursor: pointer;
      transition:
        background-color var(--ngxsmk-duration-fast) ease,
        border-color var(--ngxsmk-duration-fast) ease;
    }

    .ngxsmk-sc-ex__copy-btn:hover {
      background: var(--color-bg-elevated);
      border-color: var(--color-border-light);
    }

    .ngxsmk-sc-ex__code-wrap {
      border-top: 1px solid var(--color-border);
      background: var(--color-bg-code);
      color: #e4e4e7;
    }

    .ngxsmk-sc-ex__code-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0.5rem 1rem;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    }

    .ngxsmk-sc-ex__code-tag {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      font-family: var(--font-family-mono);
      font-size: 0.68rem;
      letter-spacing: 0.06em;
      color: #a1a1aa;
    }

    .ngxsmk-sc-ex__code-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: #34d399;
    }

    .ngxsmk-sc-ex__code-dot--amber {
      background: #f59e0b;
    }

    .ngxsmk-sc-ex__code-copy {
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
      padding: 0.25rem 0.55rem;
      border-radius: 5px;
      border: 1px solid rgba(255, 255, 255, 0.14);
      background: transparent;
      color: #e4e4e7;
      font-size: 0.72rem;
      cursor: pointer;
    }

    .ngxsmk-sc-ex__code-copy:hover {
      background: rgba(255, 255, 255, 0.08);
    }

    .ngxsmk-sc-ex__code {
      margin: 0;
      padding: 1rem 1.15rem;
      overflow-x: auto;
      font-family: var(--font-family-mono);
      font-size: 0.78rem;
      line-height: 1.65;
      color: #f4f4f5;
    }

    .ngxsmk-sc-ex__api {
      padding: 1.1rem 1.25rem;
      border-top: 1px solid var(--color-border);
      background: var(--color-bg-card);
    }
    .ngxsmk-sc-ex__api-link {
      display: inline-block;
      margin-bottom: 1rem;
      color: var(--brand-accent);
      font-size: 0.85rem;
      font-weight: 600;
    }

    ngxsmk-heading.ngxsmk-sc-ex__api-title {
      display: flex;
      align-items: center;
      gap: 0.45rem;
      margin: 0 0 0.65rem;
      font-family: var(--font-family-mono);
      font-size: 0.72rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: var(--color-text-dim);
    }

    .ngxsmk-sc-ex__api-title:not(:first-child) {
      margin-top: 1.25rem;
    }

    .ngxsmk-sc-ex__api-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: var(--brand-accent);
    }

    .ngxsmk-sc-ex__api-dot--amber {
      background: #d97706;
    }

    .ngxsmk-sc-ex__table-wrap {
      overflow-x: auto;
      border: 1px solid var(--color-border);
      border-radius: var(--radius-md);
    }

    .ngxsmk-sc-ex__table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.8rem;
      text-align: left;
    }

    .ngxsmk-sc-ex__table th,
    .ngxsmk-sc-ex__table td {
      padding: 0.55rem 0.8rem;
      border-bottom: 1px solid var(--color-border);
    }

    .ngxsmk-sc-ex__table th {
      font-family: var(--font-family-mono);
      font-size: 0.68rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--color-text-dim);
      background: var(--color-bg-sidebar);
    }

    .ngxsmk-sc-ex__table tbody tr:last-child td {
      border-bottom: none;
    }

    .ngxsmk-sc-ex__table code {
      font-family: var(--font-family-mono);
      font-size: 0.76rem;
      color: var(--color-text-main);
    }

    .ngxsmk-sc-ex__badge {
      display: inline-block;
      font-family: var(--font-family-mono);
      font-size: 0.68rem;
      padding: 0.1rem 0.42rem;
      border-radius: 4px;
      border: 1px solid var(--color-border);
      background: var(--color-bg-sidebar);
      color: var(--color-text-muted);
    }

    .ngxsmk-sc-ex__badge--signal,
    .ngxsmk-sc-ex__badge--model {
      border-color: color-mix(in srgb, var(--brand-accent) 35%, transparent);
      background: var(--brand-accent-soft);
      color: var(--brand-accent);
    }

    .ngxsmk-sc-ex__api-note {
      margin: 0.9rem 0 0;
      font-size: 0.78rem;
      color: var(--color-text-dim);
      line-height: 1.5;
    }

    .ngxsmk-sc-ex__api-note code {
      font-family: var(--font-family-mono);
      font-size: 0.74rem;
      color: var(--color-text-main);
    }

    .ngxsmk-sc-ex button:focus-visible {
      outline: var(--ngxsmk-space-0-5) solid var(--ngxsmk-color-ring);
      outline-offset: var(--ngxsmk-space-0-5);
    }

    @media (pointer: coarse) {
      .ngxsmk-sc-ex__vp-btn,
      .ngxsmk-sc-ex__tab,
      .ngxsmk-sc-ex__selector-pill {
        min-block-size: var(--ngxsmk-touch-target-min);
        min-inline-size: var(--ngxsmk-touch-target-min);
      }
    }

    @media (max-width: 640px) {
      .ngxsmk-sc-ex__head {
        padding: 0.9rem 1rem;
      }
      .ngxsmk-sc-ex__viewports {
        display: none;
      }
      .ngxsmk-sc-ex__preview {
        padding: 1.15rem 0.85rem;
      }
      .ngxsmk-sc-ex__actions {
        padding: 0.45rem 0.7rem;
      }
    }
  `,
})
export class ShowcaseExample {
  readonly anchor = input<string>();
  readonly title = input.required<string>();
  readonly description = input<string>('');
  /** Optional source snippet shown in a collapsible panel. */
  readonly code = input<string>('');
  /**
   * Optional component class. When provided, the "API" panel lists the
   * component's public inputs (properties + attributes) and outputs,
   * extracted at runtime via `reflectComponentType`.
   */
  readonly component = input<Type<unknown> | null>(null);
  /** Override the reflected selector; an empty string suppresses the API reference link. */
  readonly apiSelector = input<string | null>(null);
  /** Optional customization snippet shown in the "Customize" panel. */
  readonly customize = input<string>('');

  protected readonly panel = signal<ApiPanel | null>(null);
  protected readonly viewport = signal<'full' | 'tablet' | 'mobile'>('full');
  protected readonly copiedCode = signal(false);
  protected readonly copiedPreview = signal(false);
  protected readonly copiedSelector = signal(false);

  protected toggle(panel: ApiPanel): void {
    this.panel.update((current) => (current === panel ? null : panel));
  }

  protected readonly metadata = computed(() => {
    const component = this.component();
    return component ? reflectComponentType(component as Type<unknown>) : null;
  });

  protected readonly inputs = computed(() => this.metadata()?.inputs ?? []);

  protected readonly outputs = computed(() => this.metadata()?.outputs ?? []);

  /** Names of the component's outputs, used to detect two-way (`model`) inputs. */
  protected readonly outputNames = computed(() => new Set(this.outputs().map((o) => o.propName)));

  /** A `model()` input exposes a `propNameChange` output - mark it as two-way. */
  protected isModel(propName: string): boolean {
    return this.outputNames().has(`${propName}Change`);
  }

  protected readonly selector = computed(() => {
    const meta = this.metadata();
    if (!meta?.selector) return '';
    return meta.selector.split(',')[0].trim();
  });

  protected readonly displaySelector = computed(() => {
    const sel = this.selector();
    if (!sel) return '';
    if (sel.includes('[')) {
      const match = sel.match(/\[([^\]]+)\]/);
      if (match) return `[${match[1]}]`;
      return sel;
    }
    return `<${sel}>`;
  });

  protected showCopied(flag: WritableSignal<boolean>): void {
    flag.set(true);
    setTimeout(() => flag.set(false), 1500);
  }

  readonly elementId = computed(() => {
    return (
      this.anchor() ??
      this.title()
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
    );
  });

  protected openStackBlitz(): void {
    if (typeof document === 'undefined') return;
    if (!this.code()) return;

    const project = {
      title: `NGXSMK - ${this.title()}`,
      description: this.description() || 'NGXSMK Component Live Sandbox',
      template: 'node' as const,
      files: {
        'package.json': JSON.stringify(
          {
            name: 'ngxsmk-demo',
            version: '0.0.0',
            scripts: {
              start: 'ng serve',
              build: 'ng build',
            },
            dependencies: {
              '@angular/core': '^19.0.0',
              '@angular/common': '^19.0.0',
              '@angular/compiler': '^19.0.0',
              '@angular/forms': '^19.0.0',
              '@angular/platform-browser': '^19.0.0',
              '@angular/platform-browser-dynamic': '^19.0.0',
              '@angular/router': '^19.0.0',
              '@ngxsmk/core': 'latest',
              '@ngxsmk/theme': 'latest',
              rxjs: '~7.8.0',
              tslib: '^2.3.0',
              'zone.js': '~0.15.0',
            },
            devDependencies: {
              '@angular-devkit/build-angular': '^19.0.0',
              '@angular/cli': '^19.0.0',
              '@angular/compiler-cli': '^19.0.0',
              typescript: '~5.6.0',
            },
          },
          null,
          2,
        ),
        'angular.json': JSON.stringify(
          {
            $schema: './node_modules/@angular/cli/lib/config/schema.json',
            version: 1,
            newProjectRoot: 'projects',
            projects: {
              demo: {
                projectType: 'application',
                root: '',
                sourceRoot: 'src',
                architect: {
                  build: {
                    builder: '@angular-devkit/build-angular:application',
                    options: {
                      outputPath: 'dist/demo',
                      index: 'src/index.html',
                      browser: 'src/main.ts',
                      polyfills: ['zone.js'],
                      tsConfig: 'tsconfig.app.json',
                      styles: ['src/styles.css'],
                    },
                  },
                  serve: {
                    builder: '@angular-devkit/build-angular:dev-server',
                    options: { buildTarget: 'demo:build' },
                  },
                },
              },
            },
          },
          null,
          2,
        ),
        'tsconfig.json': JSON.stringify(
          {
            compileOnSave: false,
            compilerOptions: {
              outDir: './dist/out-tsc',
              forceConsistentCasingInFileNames: true,
              strict: false,
              noImplicitOverride: true,
              noPropertyAccessFromIndexSignature: false,
              noImplicitReturns: true,
              noFallthroughCasesInSwitch: true,
              sourceMap: true,
              declaration: false,
              downlevelIteration: true,
              experimentalDecorators: true,
              moduleResolution: 'node',
              importHelpers: true,
              target: 'ES2022',
              module: 'ES2022',
              useDefineForClassFields: false,
              lib: ['ES2022', 'dom'],
            },
            angularCompilerOptions: { enableI18nLegacyMessageIdFormat: false },
          },
          null,
          2,
        ),
        'tsconfig.app.json': JSON.stringify(
          {
            extends: './tsconfig.json',
            compilerOptions: {
              outDir: './out-tsc/app',
              types: [],
            },
            files: ['src/main.ts'],
            include: ['src/**/*.d.ts'],
          },
          null,
          2,
        ),
        'src/index.html':
          '<!doctype html>\n<html lang="en">\n<head><meta charset="utf-8"><title>Demo</title><base href="/"><meta name="viewport" content="width=device-width, initial-scale=1"></head>\n<body><app-root></app-root></body>\n</html>',
        'src/main.ts': [
          "import { bootstrapApplication } from '@angular/platform-browser';",
          "import { AppComponent } from './app/app.component';",
          '',
          'bootstrapApplication(AppComponent);',
        ].join('\n'),
        'src/app/app.component.ts': [
          "import { Component } from '@angular/core';",
          "import { DemoComponent } from './demo.component';",
          '',
          '@Component({',
          "  selector: 'app-root',",
          '  imports: [DemoComponent],',
          "  template: '<app-demo />',",
          '})',
          'export class AppComponent {}',
        ].join('\n'),
        'src/app/demo.component.ts': [
          "import { Component } from '@angular/core';",
          '',
          '@Component({',
          "  selector: 'app-demo',",
          '  template: `' +
            this.code().replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$/g, '\\$') +
            '`,',
          '})',
          'export class DemoComponent {}',
        ].join('\n'),
        'src/styles.css':
          "@import '@ngxsmk/theme/styles/ngxsmk.css';\n\nbody { font-family: system-ui, sans-serif; padding: 2rem; }\n",
      },
    };

    const script = document.createElement('script');
    script.src = 'https://unpkg.com/@stackblitz/sdk@1/bundles/sdk.umd.js';
    script.onload = () => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const sdk = (window as any).StackBlitzSDK as
        { openProject: (project: unknown, opts?: Record<string, unknown>) => void } | undefined;
      if (sdk) {
        sdk.openProject(project, {
          newWindow: true,
          openFile: 'src/app/demo.component.ts',
        });
      } else {
        this.fallbackFormPost(project);
      }
    };
    script.onerror = () => this.fallbackFormPost(project);
    document.body.appendChild(script);
  }

  private fallbackFormPost(project: {
    title: string;
    description: string;
    files: Record<string, string>;
  }): void {
    const form = document.createElement('form');
    form.method = 'POST';
    form.action = 'https://stackblitz.com/run';
    form.target = '_blank';
    form.style.display = 'none';

    const addField = (name: string, value: string) => {
      const field = document.createElement('input');
      field.type = 'hidden';
      field.name = name;
      field.value = value;
      form.appendChild(field);
    };

    addField('project[title]', project.title);
    addField('project[description]', project.description);
    addField('project[template]', 'angular-cli');
    addField(
      'project[dependencies]',
      JSON.stringify({
        '@angular/core': '^19.0.0',
        '@angular/common': '^19.0.0',
        '@angular/forms': '^19.0.0',
        '@ngxsmk/core': 'latest',
        '@ngxsmk/theme': 'latest',
        rxjs: '~7.8.0',
        tslib: '^2.3.0',
      }),
    );

    for (const [path, content] of Object.entries(project.files)) {
      addField(`project[files][${path}]`, content);
    }

    document.body.appendChild(form);
    form.submit();
    setTimeout(() => document.body.removeChild(form), 100);
  }
}
