import { NgxsmkButton } from '@ngxsmk/core/button';
import {
  Component,
  computed,
  ElementRef,
  HostListener,
  inject,
  signal,
  ChangeDetectionStrategy,
} from '@angular/core';
import { UpperCasePipe } from '@angular/common';
import { TranslatePipe } from '@ngx-translate/core';
import { LangService } from './lang.service';
import { isRtl } from './langs';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-language-switcher',
  standalone: true,
  imports: [NgxsmkButton, TranslatePipe, UpperCasePipe],
  template: `
    <div class="lang" [class.lang--rtl]="isRtl()">
      <button
        ngxsmk-button
        variant="ghost"
        size="sm"
        class="lang__btn"
        type="button"
        [attr.aria-label]="'language.select' | translate"
        [attr.aria-expanded]="open()"
        (click)="open.set(!open())"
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
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="10" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <path
            d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"
          />
        </svg>
        <span class="lang__code">{{ active().code | uppercase }}</span>
      </button>

      @if (open()) {
        <ul class="lang__menu" role="listbox" [attr.aria-label]="'language.select' | translate">
          @for (l of langs; track l.code) {
            <li role="option" [attr.aria-selected]="l.code === active().code">
              <button
                ngxsmk-button
                variant="ghost"
                size="sm"
                class="lang__item"
                type="button"
                [class.lang__item--active]="l.code === active().code"
                (click)="choose(l.code)"
              >
                <span class="lang__flag" aria-hidden="true">{{ l.flag }}</span>
                <span class="lang__label">{{ l.label }}</span>
              </button>
            </li>
          }
        </ul>
      }
    </div>
  `,
  styles: `
    .lang {
      position: relative;
      flex-shrink: 0;
    }

    .lang__btn {
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
      height: 30px;
      padding: 0 0.5rem;
      border: 1px solid var(--color-border);
      border-radius: 7px;
      background: transparent;
      color: var(--color-text-muted);
      cursor: pointer;
      font-family: var(--font-family-mono);
      font-size: 0.72rem;
      font-weight: 600;
      transition:
        color 0.14s ease,
        border-color 0.14s ease,
        background-color 0.14s ease;
    }

    .lang__btn:hover {
      color: var(--color-text-main);
      background: var(--color-bg-elevated);
      border-color: var(--color-border-light);
    }

    .lang__menu {
      position: absolute;
      top: calc(100% + 0.35rem);
      inset-inline-end: 0;
      z-index: var(--ngxsmk-z-dropdown, 1200);
      margin: 0;
      padding: 0.25rem;
      list-style: none;
      min-width: 10.5rem;
      background: var(--color-bg-card);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-md);
      box-shadow: var(--shadow-lg);
      display: flex;
      flex-direction: column;
      gap: 0.1rem;
    }

    .lang--rtl .lang__menu {
      inset-inline-end: auto;
      inset-inline-start: 0;
    }

    .lang__item {
      display: flex;
      align-items: center;
      gap: 0.55rem;
      width: 100%;
      padding: 0.42rem 0.6rem;
      border: none;
      border-radius: 6px;
      background: transparent;
      color: var(--color-text-main);
      cursor: pointer;
      font-family: inherit;
      font-size: 0.8rem;
      text-align: start;
      transition: background-color 0.12s ease;
    }

    .lang__item:hover {
      background: var(--color-bg-elevated);
    }

    .lang__item--active {
      background: var(--brand-accent-soft);
      color: var(--brand-accent);
      font-weight: 600;
    }

    .lang__flag {
      font-size: 0.9rem;
      line-height: 1;
    }
  `,
})
export class LanguageSwitcher {
  private readonly lang = inject(LangService);
  private readonly host = inject(ElementRef);
  readonly langs = this.lang.langs;
  readonly open = signal(false);

  readonly active = computed(
    () => this.langs.find((l) => l.code === this.lang.current()) ?? this.langs[0],
  );
  readonly isRtl = computed(() => isRtl(this.lang.current()));

  choose(code: string): void {
    this.lang.setLang(code);
    this.open.set(false);
  }

  @HostListener('document:pointerdown', ['$event'])
  onPointerDown(e: PointerEvent): void {
    if (this.open() && !this.host.nativeElement.contains(e.target as Node)) {
      this.open.set(false);
    }
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    this.open.set(false);
  }
}
