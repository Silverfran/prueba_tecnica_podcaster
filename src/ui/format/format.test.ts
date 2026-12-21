import { describe, expect, it } from 'vitest';

import { formatDate } from './formatDate';
import { formatDuration } from './formatDuration';

describe('formatDate', () => {
  it('formats as day/month/year like the mockup', () => {
    expect(formatDate('2016-03-01T08:00:00Z')).toBe('1/3/2016');
    expect(formatDate('2015-12-17T08:00:00Z')).toBe('17/12/2015');
  });

  it('returns an empty string for an invalid date', () => {
    expect(formatDate('not a date')).toBe('');
  });
});

describe('formatDuration', () => {
  it('formats minutes and seconds', () => {
    expect(formatDuration(843_000)).toBe('14:03');
    expect(formatDuration(5_000)).toBe('00:05');
  });

  it('adds hours when needed', () => {
    expect(formatDuration(3_723_000)).toBe('1:02:03');
  });

  it('shows a dash when the duration is unknown', () => {
    expect(formatDuration(null)).toBe('-');
  });
});
