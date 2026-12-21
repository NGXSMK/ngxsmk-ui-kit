import { Injectable, inject, signal } from '@angular/core';
import { NgxsmkThemeService, presets } from '@ngxsmk/theme';

@Injectable({ providedIn: 'root' })
export class DemoPreset {
  private readonly theme = inject(NgxsmkThemeService);
  private readonly selected = signal('ink');
  readonly active = this.selected.asReadonly();

  apply(name: string): void {
    if (!Object.hasOwn(presets, name)) return;
    this.theme.applyTheme(presets[name]);
    this.selected.set(name);
  }
}
