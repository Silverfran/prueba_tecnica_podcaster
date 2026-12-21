import { describe, expect, it } from 'vitest';

import { topPodcastsFixture } from '@/test/fixtures/topPodcasts';

import { mapTopPodcastEntry } from './podcastMapper';

const [first, , withoutSummary] = topPodcastsFixture.feed.entry ?? [];

describe('mapTopPodcastEntry', () => {
  it('maps a feed entry to the domain model, choosing the largest image', () => {
    if (!first) throw new Error('fixture missing');
    expect(mapTopPodcastEntry(first)).toEqual({
      id: '1',
      title: 'All Songs Considered',
      author: 'NPR',
      imageUrl: 'https://example.com/1/170.png',
      description: 'New music from NPR.',
    });
  });

  it('uses an empty description when the feed has no summary', () => {
    if (!withoutSummary) throw new Error('fixture missing');
    expect(mapTopPodcastEntry(withoutSummary).description).toBe('');
  });
});
