# NGXSMK quickstart

The smallest useful NGXSMK app: zoneless Angular, one stylesheet, a handful of
components (`button`, `card`, `form-field` + `input`, `dialog`, `switch`,
layout primitives) and runtime dark mode.

[![Open in StackBlitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/NGXSMK/ngxsmk-ui-kit/tree/main/examples/quickstart?file=src%2Fapp%2Fapp.ts)

## Run locally

```bash
npm install
npm start
```

## Give the switch your brand color

Open the starter and turn on **Dark mode**. To change the checked track to your
brand color, add this rule to `src/styles.css`:

```css
ngxsmk-switch {
  --ngxsmk-switch-checked-bg: #7042ad;
}
```

Toggle the switch with Space to compare the two states. The override applies
to the checked track. The unchecked track still uses the active theme.

## What to look at

- `angular.json` `styles` — loads `@ngxsmk/theme/styles/ngxsmk.css` plus the
  directive styles for `button` / `input` (native-element attribute APIs).
- `src/main.ts` — `provideZonelessChangeDetection()`; there is no `zone.js`.
- `src/app/app.ts` — every component is imported from its own secondary entry
  point (`@ngxsmk/core/button`, `@ngxsmk/core/card`, …) so only what you use is
  bundled. Inputs are signals; `[(open)]` and `[(ngModel)]` just work.
- Dark mode is the `dark` class on `<html>`, toggled through
  `NgxsmkThemeService` from `@ngxsmk/theme`.

Next steps: browse the [live demo](https://ngxsmk.github.io/ngxsmk-ui-kit),
the [component API reference](https://ngxsmk.github.io/ngxsmk-ui-kit/api), or
run `ng add @ngxsmk/core` in an existing project.

## Test unpublished local packages

From the repository root, build the libraries, then install the built packages into this example:

```bash
npm run theme:css
npm run build:libs
cd examples/quickstart
npm install --no-save --package-lock=false --install-links ../../dist/ngxsmk/core ../../dist/ngxsmk/cdk ../../dist/ngxsmk/theme
npm start
```

Repeat the local package install after rebuilding the libraries. The normal `npm install` above uses the published versions.
