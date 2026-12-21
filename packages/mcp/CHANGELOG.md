# @ngxsmk/mcp

## 4.0.0

## 3.3.0

- MCP server version bumped to 3.3.0 in sync with the monorepo release.
- Component database regenerated with the current `@ngxsmk/core` surface.

## 3.2.0

- MCP server version bumped to 3.2.0 in sync with the monorepo release.
- Component database regenerated with the current `@ngxsmk/core` surface.

## 3.1.0

- MCP server version bumped to 3.1.0 in sync with the monorepo release.
- Component database regenerated to include 6 new components: `time-picker`,
  `breadcrumb`, `chip-group`, `icon`, `input-mask`, and `menubar`.

## 1.3.2

- The component database is now auto-generated from `packages/core` sources
  (214 components, previously 3 hand-written entries). Regenerate with
  `node tools/scripts/generate-ai-docs.mjs`.
- `ngxsmk_search_components` matches descriptions and entry points, supports
  multi-term queries, and returns import paths.
- `ngxsmk_explain_api` accepts class names or selectors and includes the
  standalone import statement and a generated usage snippet.

## 1.3.1
