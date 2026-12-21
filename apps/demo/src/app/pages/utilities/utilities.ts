import { NgxsmkText } from '@ngxsmk/core/text';
import { NgxsmkKbd } from '@ngxsmk/core/kbd';
import { NgxsmkCode } from '@ngxsmk/core/code';
import { NgxsmkCard } from '@ngxsmk/core/card';
import { NgxsmkCheckbox } from '@ngxsmk/core/checkbox';
import { viewChildren, Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { CategoryHeading } from '../../showcase/category-heading';
import { ShowcaseExample } from '../../showcase/showcase-example';
import { NgxsmkButton } from '@ngxsmk/core/button';
import { NgxsmkVisuallyHidden } from '@ngxsmk/core/visually-hidden';
import { NgxsmkFocusTrap } from '@ngxsmk/core/focus-trap';
import { NgxsmkClickOutside } from '@ngxsmk/core/click-outside';
import { NgxsmkKeyboardShortcut } from '@ngxsmk/core/keyboard-shortcut';
import { NgxsmkCopyToClipboard } from '@ngxsmk/core/copy-to-clipboard';
import { NgxsmkScrollLock } from '@ngxsmk/core/scroll-lock';
import { NgxsmkResizeObserver } from '@ngxsmk/core/resize-observer';
import { NgxsmkIntersectionObserver } from '@ngxsmk/core/intersection-observer';
import { NgxsmkMediaQuery } from '@ngxsmk/core/media-query';
import { NgxsmkMediaTheme } from '@ngxsmk/core/media-theme';
import { NgxsmkLazyLoad } from '@ngxsmk/core/lazy-load';
import { NgxsmkLet, NgxsmkRxLet } from '@ngxsmk/core/let';
import { NgxsmkAnimate } from '@ngxsmk/core/animation-core';
import {
  NgxsmkHover,
  NgxsmkPress,
  NgxsmkNumberTicker,
  NgxsmkTiltCard,
} from '@ngxsmk/core/animation';
import { NgxsmkPlayground } from '@ngxsmk/core/playground';
import { of } from 'rxjs';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'utilities-page',
  standalone: true,
  imports: [
    NgxsmkText,
    NgxsmkKbd,
    NgxsmkCode,
    NgxsmkCard,
    NgxsmkCheckbox,
    CategoryHeading,
    ShowcaseExample,
    NgxsmkButton,
    NgxsmkVisuallyHidden,
    NgxsmkFocusTrap,
    NgxsmkClickOutside,
    NgxsmkKeyboardShortcut,
    NgxsmkCopyToClipboard,
    NgxsmkScrollLock,
    NgxsmkResizeObserver,
    NgxsmkIntersectionObserver,
    NgxsmkMediaQuery,
    NgxsmkMediaTheme,
    NgxsmkLazyLoad,
    NgxsmkLet,
    NgxsmkRxLet,
    NgxsmkAnimate,
    NgxsmkHover,
    NgxsmkPress,
    NgxsmkNumberTicker,
    NgxsmkTiltCard,
    NgxsmkPlayground,
    TranslatePipe,
  ],
  template: `
    <demo-category-heading [examples]="examples()">
      <h1 class="ngxsmk-page-title">{{ 'category.utilities' | translate }}</h1>
      <ngxsmk-text variant="inherit" color="inherit" class="ngxsmk-page-desc">
        {{ 'utilities.desc' | translate }}
      </ngxsmk-text>
    </demo-category-heading>

    <showcase-example
      [title]="'utilities.visuallyHidden' | translate"
      [description]="'utilities.visuallyHiddenDesc' | translate"
      [code]="codeVisuallyHidden"
      [component]="NgxsmkVisuallyHidden"
      apiSelector="[ngxsmkVisuallyHidden]"
    >
      <div class="ngxsmk-sc-surface" style="flex: 1 1 100%">
        <ngxsmk-text variant="inherit" color="inherit" style="margin:0 0 .5rem">
          <button ngxsmk-button size="sm" (click)="showHidden.update((v) => !v)">
            {{ (showHidden() ? 'utilities.hide' : 'utilities.reveal') | translate }}
            {{ 'utilities.theHiddenText' | translate }}
          </button>
        </ngxsmk-text>
        @if (showHidden()) {
          <ngxsmk-text variant="inherit" color="inherit" style="margin:0">
            {{ 'utilities.visibleLabel' | translate }}
            <span ngxsmkVisuallyHidden>{{ 'utilities.extraDescription' | translate }}</span>
          </ngxsmk-text>
        } @else {
          <ngxsmk-text variant="inherit" color="inherit" style="margin:0">
            {{ 'utilities.visibleLabel' | translate }}{{ 'utilities.extraDescription' | translate }}
          </ngxsmk-text>
        }
        <ngxsmk-text variant="inherit" color="inherit" class="ngxsmk-demo-hint">
          {{ 'utilities.toggleCompareHint' | translate }}
        </ngxsmk-text>
      </div>
    </showcase-example>

    <showcase-example
      [title]="'utilities.focusTrap' | translate"
      [description]="'utilities.focusTrapDesc' | translate"
      [code]="codeFocusTrap"
      [component]="NgxsmkButton"
    >
      <div class="ngxsmk-sc-surface" style="flex: 1 1 100%">
        <ngxsmk-text variant="inherit" color="inherit" style="margin:0 0 .5rem">
          <button ngxsmk-button size="sm" (click)="focusTrapped.update((v) => !v)">
            {{
              'utilities.trapIs'
                | translate
                  : {
                      state: focusTrapped()
                        ? ('utilities.on' | translate)
                        : ('utilities.off' | translate),
                    }
            }}
          </button>
        </ngxsmk-text>
        <div [ngxsmkFocusTrap]="focusTrapped()" class="ngxsmk-trap-box">
          <button ngxsmk-button size="sm">{{ 'utilities.first' | translate }}</button>
          <button ngxsmk-button size="sm">{{ 'utilities.middle' | translate }}</button>
          <button ngxsmk-button size="sm">{{ 'utilities.last' | translate }}</button>
          <a ngxsmk-link href="#">{{ 'utilities.focusableLink' | translate }}</a>
        </div>
        <ngxsmk-text variant="inherit" color="inherit" class="ngxsmk-demo-hint">
          {{ 'utilities.trapHint' | translate }}
        </ngxsmk-text>
      </div>
    </showcase-example>

    <showcase-example
      [title]="'utilities.clickOutside' | translate"
      [description]="'utilities.clickOutsideDesc' | translate"
      [code]="codeClickOutside"
      [component]="NgxsmkButton"
    >
      <div class="ngxsmk-sc-surface" style="flex: 1 1 100%; position: relative">
        <button ngxsmk-button size="sm" (click)="outsideOpen.set(true)">
          {{
            outsideOpen()
              ? ('utilities.popoverOpen' | translate)
              : ('utilities.openPopover' | translate)
          }}
        </button>
        @if (outsideOpen()) {
          <div
            class="ngxsmk-popover"
            ngxsmkClickOutside
            (ngxsmkClickOutside)="outsideOpen.set(false)"
          >
            {{ 'utilities.popoverCloseText' | translate }}
          </div>
        }
        <ngxsmk-text variant="inherit" color="inherit" class="ngxsmk-demo-hint">
          {{ 'utilities.clickOutsideHint' | translate }}
        </ngxsmk-text>
      </div>
    </showcase-example>

    <showcase-example
      [title]="'utilities.keyboardShortcut' | translate"
      [description]="'utilities.keyboardShortcutDesc' | translate"
      [code]="codeShortcut"
      [component]="NgxsmkKeyboardShortcut"
      apiSelector="[ngxsmkKeyboardShortcut]"
    >
      <div class="ngxsmk-sc-surface" style="flex: 1 1 100%">
        <ngxsmk-text variant="inherit" color="inherit" style="margin:0">
          Press <kbd ngxsmk-kbd>Ctrl</kbd> + <kbd ngxsmk-kbd>Shift</kbd> + <kbd ngxsmk-kbd>L</kbd>
          <span ngxsmkKeyboardShortcut="ctrl+shift+l" (shortcutPressed)="onShortcut()"></span>
        </ngxsmk-text>
        <ngxsmk-text variant="inherit" color="inherit" style="margin:.5rem 0 0">
          {{ 'utilities.triggered' | translate: { count: shortcutCount() } }}
          <span class="ngxsmk-demo-log">{{ shortcutLog() }}</span>
        </ngxsmk-text>
      </div>
    </showcase-example>

    <showcase-example
      [title]="'utilities.copyToClipboard' | translate"
      [description]="'utilities.copyToClipboardDesc' | translate"
      [code]="codeCopy"
      [component]="NgxsmkCopyToClipboard"
      apiSelector="[ngxsmkCopyToClipboard]"
    >
      <div class="ngxsmk-sc-surface" style="flex: 1 1 100%">
        <code ngxsmk-code class="ngxsmk-demo-code">npm install @ngxsmk/core</code>
        <button
          ngxsmk-button
          size="sm"
          class="ngxsmk-demo-ml"
          ngxsmkCopyToClipboard="npm install @ngxsmk/core"
          (copied)="onCopied()"
        >
          {{ copied() ? ('utilities.copied' | translate) : ('utilities.copy' | translate) }}
        </button>
        @if (copied()) {
          <ngxsmk-text variant="inherit" color="inherit" class="ngxsmk-demo-hint">{{
            'utilities.copiedHint' | translate
          }}</ngxsmk-text>
        }
      </div>
    </showcase-example>

    <showcase-example
      [title]="'utilities.scrollLock' | translate"
      [description]="'utilities.scrollLockDesc' | translate"
      [code]="codeScrollLock"
      [component]="NgxsmkScrollLock"
      apiSelector="[ngxsmkScrollLock]"
    >
      <div class="ngxsmk-sc-surface" style="flex: 1 1 100%">
        <button
          ngxsmk-button
          size="sm"
          [variant]="scrollLocked() ? 'primary' : 'ghost'"
          [ngxsmkScrollLock]="scrollLocked()"
          (click)="scrollLocked.update((v) => !v)"
        >
          {{
            'utilities.scrollIs'
              | translate
                : {
                    state: scrollLocked()
                      ? ('utilities.locked' | translate)
                      : ('utilities.free' | translate),
                  }
          }}
        </button>
        <ngxsmk-text variant="inherit" color="inherit" class="ngxsmk-demo-hint">
          {{ 'utilities.scrollHint' | translate }}
        </ngxsmk-text>
      </div>
    </showcase-example>

    <showcase-example
      [title]="'utilities.resizeObserver' | translate"
      [description]="'utilities.resizeObserverDesc' | translate"
      [code]="codeResize"
      [component]="NgxsmkResizeObserver"
      apiSelector="[ngxsmkResizeObserver]"
    >
      <div class="ngxsmk-sc-surface" style="flex: 1 1 100%">
        <div class="ngxsmk-resize-box" ngxsmkResizeObserver (sizeChanged)="onResize($event)">
          {{ 'utilities.dragCornerResize' | translate }}
        </div>
        <ngxsmk-text variant="inherit" color="inherit" class="ngxsmk-demo-hint">
          {{ 'utilities.currentSizeLabel' | translate
          }}<strong>{{ size().width }} × {{ size().height }}px</strong>
        </ngxsmk-text>
      </div>
    </showcase-example>

    <showcase-example
      [title]="'utilities.intersectionObserver' | translate"
      [description]="'utilities.intersectionObserverDesc' | translate"
      [code]="codeIntersection"
      [component]="NgxsmkIntersectionObserver"
      apiSelector="[ngxsmkIntersectionObserver]"
    >
      <div class="ngxsmk-sc-surface" style="flex: 1 1 100%">
        <div class="ngxsmk-scroll-window">
          <div class="ngxsmk-scroll-spacer">{{ 'utilities.scrollDown' | translate }}</div>
          <div
            class="ngxsmk-observe-target"
            [class.ngxsmk-is-visible]="intersecting()"
            ngxsmkIntersectionObserver
            (intersected)="onIntersect($event)"
          >
            {{
              intersecting()
                ? ('utilities.iAmVisible' | translate)
                : ('utilities.scrollToReveal' | translate)
            }}
          </div>
          <div class="ngxsmk-scroll-spacer">{{ 'utilities.andBackUp' | translate }}</div>
        </div>
      </div>
    </showcase-example>

    <showcase-example
      [title]="'utilities.mediaQuery' | translate"
      [description]="'utilities.mediaQueryDesc' | translate"
      [code]="codeMediaQuery"
      [component]="NgxsmkMediaQuery"
      apiSelector="[ngxsmkMediaQuery]"
    >
      <div class="ngxsmk-sc-surface" style="flex: 1 1 100%">
        <div ngxsmkMediaQuery="(min-width: 768px)"></div>
        <ngxsmk-text variant="inherit" color="inherit" style="margin:0">
          {{ 'utilities.viewportIsLabel' | translate }}
          <strong>{{
            mediaMatches() ? ('utilities.desktop' | translate) : ('utilities.narrow' | translate)
          }}</strong
          >.
        </ngxsmk-text>
        <ngxsmk-text variant="inherit" color="inherit" class="ngxsmk-demo-hint">{{
          'utilities.resizeHint' | translate
        }}</ngxsmk-text>
      </div>
    </showcase-example>

    <showcase-example
      [title]="'utilities.mediaTheme' | translate"
      [description]="'utilities.mediaThemeDesc' | translate"
      [code]="codeMediaTheme"
      [component]="NgxsmkMediaTheme"
      apiSelector="[ngxsmkMediaTheme]"
    >
      <div class="ngxsmk-sc-surface" style="flex: 1 1 100%">
        <div
          class="ngxsmk-theme-box"
          ngxsmkMediaTheme
          query="(prefers-color-scheme: dark)"
          theme="dark"
        >
          {{ 'utilities.dataThemeMode' | translate
          }}<strong>{{
            prefersDark() ? ('utilities.dark' | translate) : ('utilities.none' | translate)
          }}</strong>
        </div>
        <ngxsmk-text variant="inherit" color="inherit" class="ngxsmk-demo-hint">{{
          'utilities.mediaThemeHint' | translate
        }}</ngxsmk-text>
      </div>
    </showcase-example>

    <showcase-example
      [title]="'utilities.lazyLoad' | translate"
      [description]="'utilities.lazyLoadDesc' | translate"
      [code]="codeLazy"
      [component]="NgxsmkLazyLoad"
    >
      <div class="ngxsmk-sc-surface" style="flex: 1 1 100%">
        <div class="ngxsmk-scroll-window">
          <div class="ngxsmk-scroll-spacer">{{ 'utilities.scrollToLoad' | translate }}</div>
          <ngxsmk-lazy-load rootMargin="0px">
            <div class="ngxsmk-lazy-content">
              {{ 'utilities.loadedContent' | translate }}
            </div>
          </ngxsmk-lazy-load>
          <div class="ngxsmk-scroll-spacer">{{ 'utilities.keepScrolling' | translate }}</div>
        </div>
      </div>
    </showcase-example>

    <showcase-example
      [title]="'utilities.lazyLoadCards' | translate"
      [description]="'utilities.lazyLoadCardsDesc' | translate"
      [code]="codeLazyCards"
      [component]="NgxsmkLazyLoad"
    >
      <div class="ngxsmk-sc-surface" style="flex: 1 1 100%">
        <div class="ngxsmk-scroll-window">
          <div class="ngxsmk-scroll-spacer">{{ 'utilities.cardsScrollDown' | translate }}</div>
          @for (item of lazyCards; track item.id) {
            <ngxsmk-lazy-load class="ngxsmk-lazy-slot">
              <ngxsmk-card class="ngxsmk-lazy-card">
                <div class="ngxsmk-lazy-card__thumb" [style.background]="item.color"></div>
                <div class="ngxsmk-lazy-card__body">
                  <strong>{{ item.title }}</strong>
                  <span>{{ 'utilities.renderedOnScroll' | translate }}</span>
                </div>
              </ngxsmk-card>
            </ngxsmk-lazy-load>
          }
          <div class="ngxsmk-scroll-spacer">{{ 'utilities.endOfFeed' | translate }}</div>
        </div>
      </div>
    </showcase-example>

    <showcase-example
      title="Let & RxLet"
      anchor="let"
      description="Structural directives for binding computed template variables and RxJS Observables without extra async pipes."
      [code]="codeLet"
      [component]="NgxsmkLet"
      apiSelector="[ngxsmkLet]"
    >
      <div class="ngxsmk-sc-surface" style="display:flex;flex-direction:column;gap:0.5rem;">
        <div *ngxsmkLet="shortcutCount() + 42 as computedTotal">
          <code ngxsmk-code>*ngxsmkLet</code> bound local value:
          <strong>{{ computedTotal }}</strong>
        </div>
        <div *ngxsmkRxLet="sampleStream$ as streamMsg">
          <code ngxsmk-code>*ngxsmkRxLet</code> bound Observable: <strong>{{ streamMsg }}</strong>
        </div>
      </div>
    </showcase-example>

    <showcase-example
      title="Animation Directives"
      anchor="animation"
      description="Motion primitives for hover spring physics, press feedback, 3D tilt cards, and animated number tickers."
      [code]="codeAnimation"
      [component]="NgxsmkAnimate"
      apiSelector="[ngxsmkAnimate]"
    >
      <div style="display:flex;flex-wrap:wrap;gap:1rem;align-items:center;width:100%;">
        <div
          ngxsmkAnimate
          [animateInitial]="{ opacity: 0, y: 8 }"
          [animateTarget]="{ opacity: 1, y: 0 }"
          ngxsmkHover
          [hoverScale]="1.06"
          ngxsmkPress
          [pressScale]="0.96"
          style="padding:0.9rem 1.25rem;border:1px solid var(--ngxsmk-color-outline);border-radius:10px;background:var(--ngxsmk-color-surface);cursor:pointer;user-select:none;"
        >
          Hover &amp; Press me
        </div>
        <div
          [ngxsmkTiltCard]="10"
          style="padding:0.9rem 1.25rem;border:1px solid var(--ngxsmk-color-outline);border-radius:10px;background:var(--ngxsmk-color-surface);"
        >
          <strong>3D Tilt Card</strong>
          <div style="font-size:0.78rem;opacity:0.7;">Move pointer across surface</div>
        </div>
        <div
          style="padding:0.9rem 1.25rem;border:1px solid var(--ngxsmk-color-outline);border-radius:10px;background:var(--ngxsmk-color-surface);"
        >
          <div style="font-size:0.72rem;opacity:0.7;">Number Ticker</div>
          <strong
            style="font-size:1.35rem;"
            [ngxsmkNumberTicker]="tickerTarget()"
            numberTickerSuffix="+"
          >
          </strong>
          <button
            ngxsmk-button
            size="sm"
            variant="ghost"
            style="margin-left:0.5rem;"
            (click)="bumpTicker()"
          >
            +50
          </button>
        </div>
      </div>
    </showcase-example>

    <showcase-example
      title="Playground Container"
      anchor="playground"
      description="Responsive viewport & dark-mode preview frame for isolating live component demos."
      [code]="codePlayground"
      [component]="NgxsmkPlayground"
    >
      <div style="width: 100%;">
        <ngxsmk-playground>
          <button preview ngxsmk-button [disabled]="previewDisabled()">Primary Action</button>
          <ngxsmk-checkbox knobs [(checked)]="previewDisabled">Disable button</ngxsmk-checkbox>
        </ngxsmk-playground>
      </div>
    </showcase-example>
  `,
  styles: `
    :host {
      display: block;
    }

    .ngxsmk-sc-surface {
      width: 100%;
    }

    .ngxsmk-demo-hint {
      margin: 0.75rem 0 0;
      font-size: var(--ngxsmk-text-body-sm-size);
      color: var(--ngxsmk-color-on-surface-variant, #71717a);
    }

    .ngxsmk-demo-log {
      display: inline-block;
      margin-left: 0.5rem;
      color: var(--ngxsmk-color-success, #16a34a);
    }

    .ngxsmk-demo-code {
      background: var(--ngxsmk-color-surface-variant, #f4f4f5);
      padding: 0.25rem 0.5rem;
      border-radius: 4px;
      font-size: var(--ngxsmk-text-body-sm-size);
    }

    .ngxsmk-demo-ml {
      margin-left: 0.5rem;
    }

    .ngxsmk-trap-box {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      align-items: center;
      padding: 0.75rem;
      border: 1px dashed var(--ngxsmk-color-outline, #e4e4e7);
      border-radius: var(--ngxsmk-radius-md, 0.5rem);
    }

    .ngxsmk-popover {
      position: absolute;
      top: 2.75rem;
      left: 0;
      padding: 0.75rem 1rem;
      background: var(--ngxsmk-color-surface, #fff);
      border: 1px solid var(--ngxsmk-color-outline, #e4e4e7);
      border-radius: var(--ngxsmk-radius-md, 0.5rem);
      box-shadow: var(--ngxsmk-shadow-md, 0 4px 12px rgba(0, 0, 0, 0.12));
    }

    kbd {
      display: inline-block;
      padding: 0.1rem 0.4rem;
      border: 1px solid var(--ngxsmk-color-outline, #e4e4e7);
      border-radius: 4px;
      font-family: var(--ngxsmk-font-mono);
      font-size: var(--ngxsmk-text-body-sm-size);
      background: var(--ngxsmk-color-surface-variant, #f4f4f5);
    }

    .ngxsmk-resize-box {
      width: 220px;
      height: 120px;
      padding: 0.75rem;
      resize: both;
      overflow: auto;
      border: 1px solid var(--ngxsmk-color-outline, #e4e4e7);
      border-radius: var(--ngxsmk-radius-md, 0.5rem);
      background: var(--ngxsmk-color-surface-variant, #f4f4f5);
      font-size: var(--ngxsmk-text-body-sm-size);
    }

    .ngxsmk-scroll-window {
      height: 200px;
      overflow: auto;
      border: 1px solid var(--ngxsmk-color-outline, #e4e4e7);
      border-radius: var(--ngxsmk-radius-md, 0.5rem);
    }

    .ngxsmk-scroll-spacer {
      height: 180px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--ngxsmk-color-on-surface-variant, #71717a);
      font-size: var(--ngxsmk-text-body-sm-size);
    }

    .ngxsmk-observe-target {
      margin: 0.5rem;
      padding: 1.5rem;
      text-align: center;
      border-radius: var(--ngxsmk-radius-md, 0.5rem);
      border: 1px solid var(--ngxsmk-color-outline, #e4e4e7);
      background: var(--ngxsmk-color-surface, #fff);
      color: var(--ngxsmk-color-on-surface-variant, #71717a);
      transition:
        background 0.2s,
        color 0.2s;
    }

    .ngxsmk-observe-target.ngxsmk-is-visible {
      background: var(--ngxsmk-color-primary, var(--brand-accent));
      color: #fff;
      border-color: transparent;
    }

    .ngxsmk-theme-box {
      padding: 1rem 1.25rem;
      border-radius: var(--ngxsmk-radius-md, 0.5rem);
      border: 1px solid var(--ngxsmk-color-outline, #e4e4e7);
      background: var(--ngxsmk-color-surface, #fff);
      color: var(--ngxsmk-color-on-surface, #09090b);
    }

    .ngxsmk-theme-box[data-theme-mode='dark'] {
      background: #18181b;
      color: #fafafa;
      border-color: #3f3f46;
    }

    .ngxsmk-lazy-content {
      margin: 0.5rem;
      padding: 1.5rem;
      text-align: center;
      border-radius: var(--ngxsmk-radius-md, 0.5rem);
      background: var(--ngxsmk-color-success, #16a34a);
      color: #fff;
    }

    .ngxsmk-lazy-slot {
      display: block;
      margin: 0.5rem;
    }

    .ngxsmk-lazy-card {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.75rem;
      border-radius: var(--ngxsmk-radius-md, 0.5rem);
      border: 1px solid var(--ngxsmk-color-outline, #e4e4e7);
      background: var(--ngxsmk-color-surface, #fff);
    }

    .ngxsmk-lazy-card__thumb {
      width: 48px;
      height: 48px;
      flex: 0 0 auto;
      border-radius: var(--ngxsmk-radius-sm, 0.25rem);
    }

    .ngxsmk-lazy-card__body {
      display: flex;
      flex-direction: column;
      font-size: var(--ngxsmk-text-body-sm-size);
    }

    .ngxsmk-lazy-card__body span {
      color: var(--ngxsmk-color-on-surface-variant, #71717a);
    }
  `,
})
export class UtilitiesPage {
  protected readonly examples = viewChildren(ShowcaseExample);
  protected readonly NgxsmkButton = NgxsmkButton;
  protected readonly NgxsmkVisuallyHidden = NgxsmkVisuallyHidden;
  protected readonly NgxsmkCopyToClipboard = NgxsmkCopyToClipboard;
  protected readonly NgxsmkScrollLock = NgxsmkScrollLock;
  protected readonly NgxsmkKeyboardShortcut = NgxsmkKeyboardShortcut;
  protected readonly NgxsmkResizeObserver = NgxsmkResizeObserver;
  protected readonly NgxsmkIntersectionObserver = NgxsmkIntersectionObserver;
  protected readonly NgxsmkMediaQuery = NgxsmkMediaQuery;
  protected readonly NgxsmkMediaTheme = NgxsmkMediaTheme;
  protected readonly NgxsmkLazyLoad = NgxsmkLazyLoad;
  protected readonly NgxsmkLet = NgxsmkLet;
  protected readonly NgxsmkAnimate = NgxsmkAnimate;
  protected readonly NgxsmkPlayground = NgxsmkPlayground;

  protected readonly sampleStream$ = of('Live stream value emitted');
  protected readonly tickerTarget = signal(235);

  protected bumpTicker(): void {
    this.tickerTarget.update((v) => v + 50);
  }

  protected readonly codeLet = `<div *ngxsmkLet="count() + 1 as next">Next: {{ next }}</div>\n<div *ngxsmkRxLet="stream$ as msg">{{ msg }}</div>`;
  protected readonly codeAnimation = `<div ngxsmkHover [hoverScale]="1.06" ngxsmkPress [pressScale]="0.96">Interactive card</div>\n<div [ngxsmkTiltCard]="10">3D Tilt Card</div>\n<strong [ngxsmkNumberTicker]="235" numberTickerSuffix="+"></strong>`;
  protected readonly previewDisabled = signal(false);
  protected readonly codePlayground = `<ngxsmk-playground>\n  <button preview ngxsmk-button>Primary Action</button>\n  <span knobs>Button settings</span>\n</ngxsmk-playground>`;

  protected readonly showHidden = signal(true);
  protected readonly focusTrapped = signal(true);
  protected readonly outsideOpen = signal(false);
  protected readonly shortcutCount = signal(0);
  protected readonly shortcutLog = signal('Press the shortcut to trigger it.');
  protected readonly copied = signal(false);
  protected readonly scrollLocked = signal(false);
  protected readonly size = signal({ width: 0, height: 0 });
  protected readonly intersecting = signal(false);
  protected readonly mediaMatches = signal(false);
  protected readonly prefersDark = signal(false);

  constructor() {
    if (typeof window !== 'undefined') {
      const mq = window.matchMedia('(min-width: 768px)');
      this.mediaMatches.set(mq.matches);
      mq.addEventListener('change', (e) => this.mediaMatches.set(e.matches));

      const dark = window.matchMedia('(prefers-color-scheme: dark)');
      this.prefersDark.set(dark.matches);
      dark.addEventListener('change', (e) => this.prefersDark.set(e.matches));
    }
  }

  protected onShortcut(): void {
    this.shortcutCount.update((c) => c + 1);
    this.shortcutLog.set('Triggered at ' + new Date().toLocaleTimeString());
  }

  protected onCopied(): void {
    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 2000);
  }

  protected onResize(size: { width: number; height: number }): void {
    this.size.set(size);
  }

  protected onIntersect(value: boolean): void {
    this.intersecting.set(value);
  }

  protected readonly codeVisuallyHidden = `<span ngxsmkVisuallyHidden>Extra description for screen readers</span>`;

  protected readonly codeFocusTrap = `<div ngxsmkFocusTrap [ngxsmkFocusTrap]="true">
  <button>First</button>
  <button>Last</button>
</div>`;

  protected readonly codeClickOutside = `<div ngxsmkClickOutside (ngxsmkClickOutside)="open.set(false)">
  Popover content
</div>`;

  protected readonly codeShortcut = `<span ngxsmkKeyboardShortcut="ctrl+shift+l"
      (shortcutPressed)="onShortcut()"></span>`;

  protected readonly codeCopy = `<button ngxsmkCopyToClipboard="npm install @ngxsmk/core"
        (copied)="onCopied()">Copy</button>`;

  protected readonly codeScrollLock = `<button [ngxsmkScrollLock]="locked()" (click)="locked.set(!locked())">
  Toggle scroll lock
</button>`;

  protected readonly codeResize = `<div ngxsmkResizeObserver (sizeChanged)="onResize($event)">
  Resizable
</div>`;

  protected readonly codeIntersection = `<div ngxsmkIntersectionObserver (intersected)="onIntersect($event)">
  Watched element
</div>`;

  protected readonly codeMediaQuery = `<div ngxsmkMediaQuery="(min-width: 768px)"></div>
<!-- matches() signal reflects the query -->`;

  protected readonly codeMediaTheme = `<div ngxsmkMediaTheme query="(prefers-color-scheme: dark)" theme="dark">
  Theme-aware content
</div>`;

  protected readonly codeLazy = `<ngxsmk-lazy-load rootMargin="0px">
  <div>Rendered on scroll into view</div>
</ngxsmk-lazy-load>`;

  protected readonly lazyCards = [
    { id: 1, title: 'Card Alpha', color: 'linear-gradient(135deg,var(--brand-accent),#22d3ee)' },
    { id: 2, title: 'Card Bravo', color: 'linear-gradient(135deg,#16a34a,#a3e635)' },
    { id: 3, title: 'Card Charlie', color: 'linear-gradient(135deg,#f59e0b,#ef4444)' },
    { id: 4, title: 'Card Delta', color: 'linear-gradient(135deg,#a855f7,#ec4899)' },
  ];

  protected readonly codeLazyCards = `<ngxsmk-lazy-load>
  <div class="ngxsmk-lazy-card">
    <div class="ngxsmk-lazy-card__thumb"></div>
    <div class="ngxsmk-lazy-card__body">
      <strong>{{ item.title }}</strong>
      <span>Rendered on scroll into view</span>
    </div>
  </div>
</ngxsmk-lazy-load>`;
}
