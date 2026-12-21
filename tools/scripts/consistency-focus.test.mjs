import { test } from 'node:test';
import assert from 'node:assert/strict';
import { inlineStyles, hasFocusCandidate } from './consistency-focus.mjs';

test('signal input alone is not a focus candidate', () =>
  assert.equal(hasFocusCandidate("import { input } from '@angular/core';"), false));
test('recognizes native markup', () => assert.equal(hasFocusCandidate('<input/>'), true));
test('recognizes native selectors', () =>
  assert.equal(hasFocusCandidate("selector: 'button[ngxsmkButton]'"), true));
test('collects all inline styles', () =>
  assert.equal(
    inlineStyles('const a = { styles: ["first"] }; const b = { styles: ["second"] };'),
    'first\nsecond',
  ));
test('does not match custom tag prefixes', () =>
  assert.equal(hasFocusCandidate('<input-icon/>'), false));
test('recognizes links with href', () => assert.equal(hasFocusCandidate('<a href="/">'), true));
test('recognizes tabindex bindings', () =>
  assert.equal(hasFocusCandidate('<div [tabindex]="0">'), true));
test('does not invent dynamic styles', () =>
  assert.equal(inlineStyles('const a = { styles: dynamic };'), ''));
