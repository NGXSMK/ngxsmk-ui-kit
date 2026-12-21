import ts from 'typescript';

const literalText = (node) =>
  ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)
    ? node.text
    : ts.isTemplateExpression(node)
      ? [node.head.text, ...node.templateSpans.map((span) => span.literal.text)].join('')
      : '';

export function inlineStyles(content) {
  const source = ts.createSourceFile('component.ts', content, ts.ScriptTarget.Latest, true);
  const parts = [];
  const visit = (node) => {
    if (ts.isPropertyAssignment(node) && node.name.text === 'styles') {
      const items = ts.isArrayLiteralExpression(node.initializer)
        ? node.initializer.elements
        : [node.initializer];
      parts.push(...items.map(literalText));
    }
    ts.forEachChild(node, visit);
  };
  visit(source);
  return parts.join('\n');
}

// File-level signals only; comments and external templates or styles can skew the result.
export const hasFocusCandidate = (content) =>
  /<(?:button|input|select|textarea)(?![\w-])/i.test(content) ||
  /<a(?=[\s\/>])[^>]*\bhref\s*=/i.test(content) ||
  /\bselector\s*:\s*['"`]\s*(?:button|input|select|textarea|a)(?=[\s\[.#,:>'"`])/i.test(content) ||
  /\btabindex\b(?:['"]|\])?\s*[:=]/i.test(content) ||
  /\bkeydown\b/i.test(content);
