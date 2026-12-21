import { Injectable, inject } from '@angular/core';
import { NgxsmkThemeModeService, type ThemeMode } from '@ngxsmk/theme/mode';
import { NgxThemeInjectorService } from './theme-injector.service';
import { TokenOutputAdapter } from './token-adapter';
import { ThemeConfig } from './types';

export type { ThemeMode };

/**
 * Runtime theme control: dark-mode switching (class strategy) and dynamic
 * theme application by injecting generated token CSS into the document.
 *
 * Dark-mode state is backed by {@link NgxsmkThemeModeService} (`@ngxsmk/theme/mode`)
 * and CSS injection is delegated to {@link NgxThemeInjectorService}, so
 * consumers who only need dark-mode switching can import `@ngxsmk/theme/mode`
 * without pulling in the runtime CSS generator.
 *
 * SSR-safe: all DOM access goes through the injected document and degrades
 * gracefully when `window`/`matchMedia` are unavailable.
 */
@Injectable({ providedIn: 'root' })
export class NgxsmkThemeService {
  private readonly modeService = inject(NgxsmkThemeModeService);
  private readonly injector = inject(NgxThemeInjectorService);

  /** User preference: explicit light/dark or follow the OS. */
  readonly mode = this.modeService.mode;

  /** Effective darkness after resolving `system` against the OS setting. */
  readonly isDark = this.modeService.isDark;

  setMode(mode: ThemeMode): void {
    this.modeService.setMode(mode);
  }

  toggle(): void {
    this.modeService.toggle();
  }

  /** @see NgxThemeInjectorService.applyTheme */
  applyTheme(config: ThemeConfig, adapter?: TokenOutputAdapter): void {
    this.injector.applyTheme(config, adapter);
  }

  /** @see NgxThemeInjectorService.applyIonicTheme */
  applyIonicTheme(config: ThemeConfig): void {
    this.injector.applyIonicTheme(config);
  }

  /** @see NgxThemeInjectorService.clearTheme */
  clearTheme(): void {
    this.injector.clearTheme();
  }

  /** @see NgxThemeInjectorService.clearIonicTheme */
  clearIonicTheme(): void {
    this.injector.clearIonicTheme();
  }
}
