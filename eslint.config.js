// @ts-check
const eslint = require('@eslint/js');
const tseslint = require('typescript-eslint');
const angular = require('angular-eslint');

module.exports = tseslint.config(
  {
    files: ['**/*.ts'],
    extends: [
      eslint.configs.recommended,
      ...tseslint.configs.recommended,
      ...tseslint.configs.stylistic,
      ...angular.configs.tsRecommended,
    ],
    processor: angular.processInlineTemplates,
    rules: {
      // ── Angular-specific ──────────────────────────────────────────
      '@angular-eslint/directive-selector': [
        'error',
        { type: 'attribute', prefix: 'ngxsmk', style: 'camelCase' },
      ],
      '@angular-eslint/component-selector': [
        'error',
        { type: 'element', prefix: 'ngxsmk', style: 'kebab-case' },
      ],
      '@angular-eslint/no-empty-lifecycle-method': 'warn',
      '@angular-eslint/prefer-on-push-component-change-detection': 'error',
      '@angular-eslint/prefer-standalone': 'error',
      '@angular-eslint/use-lifecycle-interface': 'error',

      // ── TypeScript ────────────────────────────────────────────────
      '@typescript-eslint/no-unused-vars': [
        'warn',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/explicit-function-return-type': 'off',
      '@typescript-eslint/no-empty-function': 'warn',

      // ── General quality ───────────────────────────────────────────
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      'prefer-const': 'error',
      'no-duplicate-imports': 'error',
    },
  },
  {
    files: ['**/*.html'],
    extends: [...angular.configs.templateRecommended, ...angular.configs.templateAccessibility],
    rules: {
      // accessibility rules are enabled by default via templateAccessibility
    },
  },
  {
    // Relax rules for test files
    files: ['**/*.spec.ts'],
    rules: {
      '@typescript-eslint/no-explicit-any': 'off',
      'no-console': 'off',
    },
  },
  {
    // Relax rules for tooling scripts
    files: ['tools/**/*.ts', 'tools/**/*.mjs'],
    rules: {
      'no-console': 'off',
      '@typescript-eslint/no-require-imports': 'off',
    },
  },
  {
    // Prevent root barrel imports inside @ngxsmk/core entry points so tree-shaking
    // and FESM chunk boundaries stay minimal.
    files: ['packages/core/**/*.ts'],
    ignores: ['packages/core/public-api.ts', 'packages/core/**/*.spec.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: '@ngxsmk/cdk',
              message:
                'Import from a secondary entry point (e.g. @ngxsmk/cdk/focus-trap) instead of the root barrel.',
            },
            {
              name: '@ngxsmk/core',
              message:
                'Import from a secondary entry point (e.g. @ngxsmk/core/button) instead of the root barrel.',
            },
          ],
        },
      ],
    },
  },
  {
    // Demo app uses various non-standard prefixes for pages and components
    files: ['apps/demo/**/*.ts'],
    rules: {
      '@angular-eslint/directive-selector': 'off',
      '@angular-eslint/component-selector': 'off',
    },
  },
  {
    // Dynamic AST/preview renderers bind arbitrary component props, so loose typing is required
    files: [
      'apps/demo/src/app/pages/playground/**/*.ts',
      'apps/demo/src/app/playground/**/*.ts',
      'apps/demo/src/app/pages/interactive-playground/playground-demo-host.ts',
    ],
    rules: {
      '@typescript-eslint/no-explicit-any': 'off',
    },
  },
);
