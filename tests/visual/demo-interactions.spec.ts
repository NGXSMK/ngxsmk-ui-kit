import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }, testInfo) => {
  await page.addInitScript((mode) => {
    localStorage.setItem('ngxsmk-theme-mode', mode);
  }, testInfo.project.name);
});

test('preview reflects chart style, preset and typed input', async ({ page }) => {
  await page.goto('.');
  const preview = page.locator('.showcase-card');
  await preview.getByRole('button', { name: /^bar$/i }).click();
  await expect(preview.locator('ngxsmk-sparkline rect')).toHaveCount(30);
  await expect(preview.locator('.snippet-box')).toContainText('variant="bar"');
  const swatch = preview.getByRole('button', { name: 'Apply Violet theme' });
  const bar = preview.locator('ngxsmk-sparkline rect').first();
  const initialFill = await bar.evaluate((el) => getComputedStyle(el).fill);
  await swatch.click();
  await expect(swatch).toHaveAttribute('aria-pressed', 'true');
  await expect(bar).not.toHaveCSS('fill', initialFill);
  await preview.getByRole('button', { name: /^input$/i }).click();
  await preview.getByRole('textbox').fill('Hello');
  await expect(preview.locator('.output-val')).toHaveText('value="Hello"');
});

test('explorer sidebar stays below the header while the catalog scrolls', async ({ page }) => {
  await page.setViewportSize({ width: 1360, height: 768 });
  await page.goto('showcase/explorer');
  await expect(page.locator('.explorer-card').first()).toBeVisible();
  for (const top of [670, Number.MAX_SAFE_INTEGER]) {
    const layout = await page.evaluate((offset) => {
      window.scrollTo({ top: offset, behavior: 'instant' });
      const rect = (selector: string) => document.querySelector(selector)!.getBoundingClientRect();
      return {
        scroll: window.scrollY,
        headerTop: rect('.nav').top,
        gap: rect('.sc-sidebar').top - rect('.nav').bottom,
        footerGap: window.innerHeight - rect('.sc-sidebar__footer').bottom,
        contentGap: rect('.sc-content').left - rect('.sc-sidebar').right,
      };
    }, top);
    expect(layout.scroll).toBeGreaterThan(0);
    expect(layout.headerTop).toBe(0);
    expect(layout.gap).toBeCloseTo(0, 0);
    expect(layout.footerGap).toBeCloseTo(0, 0);
    expect(layout.contentGap).toBeGreaterThanOrEqual(0);
  }
});

test('mobile menu, category filters and catalog layout work together', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('showcase/explorer');
  const menuButton = page.locator('.nav__menu-btn');
  await menuButton.click();
  await expect(page.locator('.nav__mobile')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(menuButton).toBeFocused();
  await page.locator('.sc-menu-btn').click();
  await expect(page.locator('.sc-sidebar__search-input')).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(page.locator('.sc-menu-btn')).toBeFocused();
  await page.getByRole('combobox', { name: 'Filter by category' }).click();
  await page.getByRole('option', { name: /Form Controls/ }).click();
  await page.getByRole('button', { name: 'List view' }).click();
  await page.locator('.explorer-search-input').fill('checkbox');
  await expect(page.locator('.explorer-group')).toHaveCount(1);
  await expect(page.locator('.explorer-list .explorer-card').first()).toBeVisible();
  await expect(page.locator('.explorer-list .explorer-card-desc').first()).toBeHidden();
  await page.getByRole('button', { name: 'Grid view' }).click();
  await expect(page.locator('.explorer-card-desc').first()).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360);
});

test('forms keep themed buttons and jump to a focused example', async ({ page }) => {
  await page.goto('showcase/forms');
  const primary = page.locator('#button button[data-variant="primary"]').first();
  await expect(primary).toBeVisible();
  await expect(primary).not.toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  await page.getByRole('combobox', { name: 'Jump to example' }).click();
  await page.getByRole('option', { name: 'Button Group', exact: true }).click();
  await expect(page).toHaveURL(/#button-group$/);
  await expect(page.locator('#button-group')).toBeFocused();
});

test('article links and related posts work without a reload', async ({ page }) => {
  await page.goto('blog');
  await page.locator('.b-featured__card').click();
  await expect(page.locator('.bp__title')).toBeVisible();
  const next = page.locator('.bp__related-card').first();
  const title = await next.locator('.bp__related-name').innerText();
  await next.click();
  await expect(page.locator('.bp__title')).toHaveText(title);
  await page.locator('.bp__back').click();
  await expect(page.locator('.b-featured__card')).toBeVisible();
});

test('roadmap filters and mobile playground change the displayed content', async ({ page }) => {
  await page.goto('roadmap');
  await page.getByRole('button', { name: /in progress/i }).click();
  await expect(page.locator('.rm-card')).toHaveCount(1);
  await expect(page.locator('.rm-card--current')).toBeVisible();
  await page.setViewportSize({ width: 390, height: 840 });
  await page.goto('playground/component');
  await page.getByRole('combobox', { name: 'Choose component' }).click();
  await page.getByRole('option', { name: /^Badge ·/ }).click();
  await expect(page.locator('.pg-stage-name')).toHaveText('NgxsmkBadge');
  await expect(page.locator('.pg-stage-canvas ngxsmk-badge')).toBeVisible();
});

test('playground controls update both the preview and the generated code', async ({ page }) => {
  await page.goto('playground/component');
  const preview = page.locator('.pg-stage-canvas button[ngxsmk-button]');
  await page.getByRole('combobox', { name: 'variant' }).click();
  await page.getByRole('option', { name: 'outline', exact: true }).click();
  await expect(preview).toHaveAttribute('data-variant', 'outline');
  await expect(page.locator('.pg-card ngxsmk-code-block')).toContainText('variant="outline"');
  await page.getByRole('switch', { name: 'disabled' }).press('Space');
  await expect(preview).toBeDisabled();
});

test('theme editor exposes the kit color, density and font controls', async ({ page }) => {
  await page.goto('playground');
  await page.getByRole('button', { name: 'Theme Editor' }).click();
  await expect(page.locator('ngxsmk-color-picker').first()).toBeVisible();
  const compact = page.getByRole('radio', { name: 'Compact', exact: true });
  await compact.click();
  await expect(compact).toBeChecked();
  const heading = page.locator('.theme-select').first().getByRole('combobox');
  await heading.click();
  await page.getByRole('option', { name: 'Georgia', exact: true }).click();
  await expect(heading).toContainText('Georgia');
});

test('template preview opens via keyboard and closes with Escape', async ({ page }) => {
  await page.goto('templates');
  const preview = page.locator('button.tpl-card__hover').first();
  await preview.press('Space');
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toBeHidden();
});
test('showcase API link opens the matching reference', async ({ page }) => {
  await page.goto('showcase/forms#select');
  const example = page
    .locator('showcase-example')
    .filter({ has: page.locator('#example-color-label') });
  await example.getByRole('button', { name: 'API', exact: true }).click();
  const link = example.getByRole('link', { name: /API Reference/ });
  await expect(link).toHaveAttribute('href', '/api?q=ngxsmk-select');
  await link.click();
  await expect(page).toHaveURL(/\/api\?q=ngxsmk-select$/);
  await expect(page.locator('.api-entry')).toHaveCount(1);
  await expect(page.locator('.api-entry').first()).toContainText('NgxsmkSelect');
  await page.reload();
  await expect(page.locator('.api-entry')).toHaveCount(1);
  await expect(page.locator('.api-entry').first()).toContainText('NgxsmkSelect');
});

test('number input showcase links to its API', async ({ page }) => {
  await page.goto('showcase/forms');
  const example = page
    .locator('showcase-example')
    .filter({ has: page.locator('ngxsmk-number-input') });
  await example.getByRole('button', { name: 'API', exact: true }).click();
  const link = example.getByRole('link', { name: /API Reference/ });
  await expect(link).toHaveAttribute('href', '/api?q=ngxsmk-number-input');
  await link.click();
  await expect(page.locator('.api-entry')).toHaveCount(1);
  await expect(page.locator('.api-entry').first()).toContainText('NgxsmkNumberInput');
});

test('button directive showcase links to its API', async ({ page }) => {
  await page.goto('/showcase/forms');
  const example = page
    .locator('showcase-example')
    .filter({ has: page.getByRole('heading', { name: 'Button', exact: true }) });
  await example.getByRole('button', { name: 'API', exact: true }).click();
  const link = example.getByRole('link', { name: /API Reference/ });
  await expect(link).toBeVisible();
  await link.click();
  await expect
    .poll(() => new URL(page.url()).searchParams.get('q'))
    .toBe('button[ngxsmk-button], a[ngxsmk-button]');
  await expect(page.locator('.api-entry')).toHaveCount(1);
  await expect(page.locator('.api-entry').first()).toContainText('NgxsmkButton');
  await expect(page.locator('.api-entry').first()).toContainText('[variant]');
});

test('input directive showcases link to their API', async ({ page }) => {
  for (const title of ['Input', 'Textarea']) {
    await page.goto('/showcase/forms');
    const example = page
      .locator('showcase-example')
      .filter({ has: page.getByRole('heading', { name: title, exact: true }) });
    await example.getByRole('button', { name: 'API', exact: true }).click();
    const link = example.getByRole('link', { name: /API Reference/ });
    await expect(link).toBeVisible();
    await link.click();
    await expect
      .poll(() => new URL(page.url()).searchParams.get('q'))
      .toBe('input[ngxsmkInput], textarea[ngxsmkInput]');
    await expect(page.locator('.api-entry')).toHaveCount(1);
    await expect(page.locator('.api-entry').first()).toContainText('NgxsmkInputDirective');
  }
});
const correctedShowcaseApiLinks = [
  {
    route: 'overlay',
    title: 'Alert Dialog',
    selector: 'ngxsmk-alert-dialog',
    entry: 'NgxsmkAlertDialog',
  },
  { route: 'overlay', title: 'Tooltip', selector: '[ngxsmkTooltip]', entry: 'NgxsmkTooltip' },
  { route: 'overlay', title: 'Sheet', selector: 'ngxsmk-sheet', entry: 'NgxsmkSheet' },
  {
    route: 'utilities',
    title: 'Visually Hidden',
    selector: '[ngxsmkVisuallyHidden]',
    entry: 'NgxsmkVisuallyHidden',
  },
  {
    route: 'utilities',
    title: 'Copy to Clipboard',
    selector: '[ngxsmkCopyToClipboard]',
    entry: 'NgxsmkCopyToClipboard',
  },
  {
    route: 'utilities',
    title: 'Scroll Lock',
    selector: '[ngxsmkScrollLock]',
    entry: 'NgxsmkScrollLock',
  },
];
for (const { route, title, selector, entry } of correctedShowcaseApiLinks) {
  test(`${title} showcase links to its own API`, async ({ page }) => {
    await page.goto(`/showcase/${route}`);
    const example = page
      .locator('showcase-example')
      .filter({ has: page.getByRole('heading', { name: title, exact: true }) });
    await example.getByRole('button', { name: 'API', exact: true }).click();
    const link = example.getByRole('link', { name: /API Reference/ });
    await expect(link).toBeVisible();
    await link.click();
    await expect.poll(() => new URL(page.url()).searchParams.get('q')).toBe(selector);
    await expect(page.locator('.api-entry')).toHaveCount(1);
    await expect(page.locator('.api-entry').first()).toContainText(entry);
  });
}
const showcaseRoutes = [
  'content-typography',
  'navigation',
  'layout',
  'forms',
  'feedback',
  'data-display',
  'overlay',
  'charts',
  'ai',
  'enterprise',
  'utilities',
];
for (const route of showcaseRoutes) {
  test(`${route} showcase API links resolve to generated entries`, async ({ page, request }) => {
    const response = await request.get('/component-api.json');
    expect(response.ok()).toBeTruthy();
    const db: { components: { selector: string }[] } = await response.json();
    const normalize = (selector: string) => selector.toLowerCase().replace(/\s*,\s*/g, ',');
    const selectors = new Set(db.components.map((entry) => normalize(entry.selector)));
    await page.goto(`/showcase/${route}`);
    const buttons = page
      .locator('showcase-example')
      .getByRole('button', { name: 'API', exact: true });
    await expect(buttons.first()).toBeVisible();
    await buttons.evaluateAll((nodes) => nodes.forEach((node) => (node as HTMLElement).click()));
    const links = page.locator('showcase-example a.ngxsmk-sc-ex__api-link');
    await expect(links.first()).toBeVisible();
    const queries = await links.evaluateAll((nodes) =>
      nodes.map((node) => new URL((node as HTMLAnchorElement).href).searchParams.get('q')),
    );
    expect(queries.filter((query) => !query || !selectors.has(normalize(query)))).toEqual([]);
  });
}
test('API reference resolves reflected selector lists', async ({ page }) => {
  const query = 'ngxsmk-button-group,[ngxsmkButtonGroup]';
  await page.goto(`/api?q=${encodeURIComponent(query)}`);
  await expect(page.locator('.api-entry')).toHaveCount(1);
  await expect(page.locator('.api-entry').first()).toContainText('NgxsmkButtonGroup');
});

test('focus trap wraps around real browser tab stops', async ({ page }) => {
  await page.goto('/showcase/utilities');
  const box = page.locator('.ngxsmk-trap-box');
  await box.evaluate((el) => {
    el.insertAdjacentHTML('afterbegin', '<button id="trap-before" tabindex="-1">Before</button>');
    el.insertAdjacentHTML(
      'beforeend',
      '<button id="trap-fixed" style="position:fixed;top:0;left:0">Fixed</button><fieldset disabled><button>Disabled</button></fieldset><button id="trap-after" tabindex="-1">After</button>',
    );
  });
  const first = box.locator('button').nth(1);
  const link = box.locator('a');
  const fixed = box.locator('#trap-fixed');
  const before = box.locator('#trap-before');
  const after = box.locator('#trap-after');
  expect(await fixed.evaluate((el) => (el as HTMLElement).offsetParent)).toBeNull();
  await link.focus();
  await page.keyboard.press('Tab');
  await expect(fixed).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(first).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(fixed).toBeFocused();
  await before.focus();
  await page.keyboard.press('Shift+Tab');
  await expect(fixed).toBeFocused();
  await after.focus();
  await page.keyboard.press('Tab');
  await expect(first).toBeFocused();
});

// Positive tabindex is not yet modeled by the DOM-order boundary calculation.
test.fixme('focus trap follows positive tabindex order', async ({ page }) => {
  await page.goto('/showcase/utilities');
  const box = page.locator('.ngxsmk-trap-box');
  await box.evaluate((el) => {
    el.insertAdjacentHTML('afterbegin', '<button id="positive-one" tabindex="1">One</button>');
    el.insertAdjacentHTML('beforeend', '<button id="positive-two" tabindex="2">Two</button>');
  });
  const one = box.locator('#positive-one');
  const two = box.locator('#positive-two');
  const firstZero = box.locator('button:not([tabindex])').first();
  const lastZero = box.locator('a');
  await one.focus();
  await page.keyboard.press('Tab');
  await expect(two).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(firstZero).toBeFocused();
  await lastZero.focus();
  await page.keyboard.press('Tab');
  await expect(one).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(lastZero).toBeFocused();
});

test('catalog ranks name matches first', async ({ page }) => {
  await page.goto('/showcase/explorer');
  await page.locator('.explorer-search-input').fill('select');
  await expect(page.locator('.explorer-card-name').first()).toHaveText('Select');
});

test('number ticker updates after the target changes', async ({ page }) => {
  await page.goto('showcase/utilities');
  const ticker = page.getByText('Number Ticker', { exact: true }).locator('..');
  await expect(ticker.locator('strong')).toHaveText('235+');
  await ticker.getByRole('button', { name: '+50' }).click();
  await expect(ticker.locator('strong')).toHaveText('285+');
});
