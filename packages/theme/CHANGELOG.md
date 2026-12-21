# @ngxsmk/theme

## 4.0.0

## 3.3.0

### Changed

- Version bumped to 3.3.0 in sync with the monorepo release.

## 3.2.0

### Minor Changes

- Generated theme stylesheets (`ngxsmk.css` and presets) now append
  `@ngxsmk/core/styles` directive CSS (`button`, `input`) so a single import
  covers tokens + base control styles.
- Package `exports` include `./css` and `./styles/*.css`.

### Changed

- Version bumped to 3.2.0.

## 3.1.0

### Minor Changes

- Token updates to support new `time-picker`, `breadcrumb`, `chip-group`, `icon`, `input-mask`, and `menubar` components.
- `--ngxsmk-lightbox-fg` token added; replaces hardcoded `#fff` in `lightbox` focus-ring box-shadows.
- Governance script: 3-char hex shorthands (`#fff`/`#000`) now correctly normalised before allowlist filter.

### Changed

- Bundle size baseline updated for 254 entries (519.0 kB gzipped).
- Version bumped to 3.1.0.

## 1.3.1

### Patch Changes

- Keyboard navigation, unified focus rings, and dark-mode fixes.

  **Added**

  - Keyboard navigation for the typeahead/select family — `autocomplete`, `combobox`, `multi-select`, and `multi-selector` now support arrow keys (with wrap-around), `Home`/`End`, `Enter` to select, and `Escape` to close, matching `select`. Includes `aria-activedescendant` wiring and `role="listbox"`/`role="option"` semantics.
  - Interaction and sizing tokens: `--ngxsmk-focus-ring` / `--ngxsmk-focus-ring-error`, `--ngxsmk-opacity-{disabled,muted,faint}`, `--ngxsmk-icon-{sm,md,lg}`, `--ngxsmk-control-height-{sm,md,lg}`, `--ngxsmk-tracking-{tight,normal,wide}`, `--ngxsmk-hover-lift`, and `--ngxsmk-press-scale`.

  **Changed**

  - Every component now renders its focus ring from `var(--ngxsmk-focus-ring)` instead of three competing ad-hoc patterns.
  - Refined elevation scale — shadows gain a hairline contact layer so surfaces read crisply against white.
  - `@ngxsmk/cdk`'s main barrel no longer re-exports `@ngxsmk/cdk/testing`, keeping `axe-core` (a CommonJS dependency) out of runtime bundles. Import test helpers from `@ngxsmk/cdk/testing` directly.

  **Fixed**

  - `prefers-reduced-motion` now suppresses all token-driven motion. The generated stylesheet previously zeroed only `--ngxsmk-motion-duration` while components animate with `--ngxsmk-duration-*` directly. A `.ngxsmk-reduce-motion` class offers the same as an app-level opt-in.
  - Dark-mode color regressions in 14 components that hardcoded light-only hex fallbacks (e.g. `var(--ngxsmk-color-surface, #ffffff)`).
  - `meter` referenced a non-existent `--ngxsmk-color-danger` token; it now uses `--ngxsmk-color-error`.
  - Disabled states used seven different opacity literals; all now use `--ngxsmk-opacity-disabled`.
  - `chart-pie` defaults to non-responsive so `size` controls the diameter.
