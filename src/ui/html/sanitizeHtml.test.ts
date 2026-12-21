import { describe, expect, it } from 'vitest';

import { containsHtml, sanitizeHtml } from './sanitizeHtml';

describe('sanitizeHtml', () => {
  it('keeps formatting tags', () => {
    expect(sanitizeHtml('<p>Hello <b>world</b></p>')).toBe('<p>Hello <b>world</b></p>');
  });

  it('removes scripts and event handlers', () => {
    const html = sanitizeHtml('<p>Hi</p><script>alert(1)</script><img src="x" onerror="alert(1)">');
    expect(html).not.toMatch(/script|onerror|alert/);
    expect(html).toContain('<p>Hi</p>');
  });

  it('removes javascript: URLs', () => {
    expect(sanitizeHtml('<a href="javascript:alert(1)">click</a>')).not.toContain('javascript:');
  });

  it('opens links in a new tab, safely', () => {
    const html = sanitizeHtml('<a href="https://example.com">site</a>');
    expect(html).toContain('target="_blank"');
    expect(html).toContain('rel="noopener noreferrer"');
  });
});

describe('containsHtml', () => {
  it('detects tags', () => {
    expect(containsHtml('Some <i>text</i>')).toBe(true);
  });

  it('ignores plain text, including a lone less-than sign', () => {
    expect(containsHtml('3 < 5 and plain text')).toBe(false);
  });
});
