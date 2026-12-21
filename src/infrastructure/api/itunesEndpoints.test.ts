import { describe, expect, it } from 'vitest';

import { podcastLookupUrl } from './itunesEndpoints';

describe('podcastLookupUrl', () => {
  it('builds the lookup URL given in the brief', () => {
    expect(podcastLookupUrl('934552872')).toBe(
      'https://itunes.apple.com/lookup?id=934552872&media=podcast&entity=podcastEpisode&limit=20',
    );
  });

  it('encodes the id', () => {
    expect(podcastLookupUrl('1&x=y')).toContain('id=1%26x%3Dy');
  });
});
