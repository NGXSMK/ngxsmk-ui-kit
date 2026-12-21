import { DOCUMENT } from '@angular/common';
import { DestroyRef, Injectable, computed, effect, inject, signal } from '@angular/core';

export type ThemeMode = 'light' | 'dark' | 'system';

const STORAGE_KEY = 'ngxsmk-theme-mode';

/**
 * Lightweight dark-mode controller (`light` | `dark` | `system`) using the
 * `dark` class strategy on `<html>`.
 *
 * Intentionally decoupled from runtime CSS generation (`buildThemeCss`, presets,
 * Ionic adapters) so apps using prebuilt stylesheets pay ~1 kB gzipped instead
 * of the full `@ngxsmk/theme` token engine.
 *
 * SSR-safe: all DOM access goes through the injected `DOCUMENT`.
 */
@Injectable({ providedIn: 'root' })
export class NgxsmkThemeModeService {
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);

  /** User preference: explicit light/dark or follow the OS. */
  readonly mode: ReturnType<typeof signal<ThemeMode>>;

  private readonly systemDark: ReturnType<typeof signal<boolean>>;

  /** Effective darkness after resolving `system` against the OS setting. */
  readonly isDark: ReturnType<typeof computed<boolean>>;

  constructor() {
    this.mode = signal<ThemeMode>(this.restoreMode());
    this.systemDark = signal(this.matchSystemDark());
    this.isDark = computed(() =>
      this.mode() === 'system' ? this.systemDark() : this.mode() === 'dark',
    );

    const media = this.document.defaultView?.matchMedia?.('(prefers-color-scheme: dark)');
    if (media) {
      const onChange = (e: MediaQueryListEvent) => this.systemDark.set(e.matches);
      media.addEventListener('change', onChange);
      this.destroyRef.onDestroy(() => media.removeEventListener('change', onChange));
    }

    effect(() => {
      this.document.documentElement.classList.toggle('dark', this.isDark());
    });
  }

  setMode(mode: ThemeMode): void {
    this.mode.set(mode);
    try {
      this.document.defaultView?.localStorage?.setItem(STORAGE_KEY, mode);
    } catch {
      // Storage unavailable (SSR, privacy mode) — preference is session-only.
    }
  }

  toggle(): void {
    this.setMode(this.isDark() ? 'light' : 'dark');
  }

  private restoreMode(): ThemeMode {
    try {
      const stored = this.document.defaultView?.localStorage?.getItem(STORAGE_KEY);
      if (stored === 'light' || stored === 'dark' || stored === 'system') {
        return stored;
      }
    } catch {
      // Fall through to default.
    }
    return 'system';
  }

  private matchSystemDark(): boolean {
    return this.document.defaultView?.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
  }
}
