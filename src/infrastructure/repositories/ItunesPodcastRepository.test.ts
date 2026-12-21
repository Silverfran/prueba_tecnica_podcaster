import { describe, expect, it, vi } from 'vitest';

import { topPodcastsFixture } from '@/test/fixtures/topPodcasts';

import { TOP_PODCASTS_URL } from '../api/itunesEndpoints';

import { ItunesPodcastRepository } from './ItunesPodcastRepository';

describe('ItunesPodcastRepository', () => {
  it('fetches the top podcasts feed and maps every entry', async () => {
    const fetchJson = vi.fn().mockResolvedValue(topPodcastsFixture);
    const podcasts = await new ItunesPodcastRepository(fetchJson).getTopPodcasts();

    expect(fetchJson).toHaveBeenCalledWith(TOP_PODCASTS_URL);
    expect(podcasts.map((podcast) => podcast.title)).toEqual([
      'All Songs Considered',
      'Song Exploder',
      'Tiny Desk Concerts - Video',
    ]);
  });

  it('rejects responses that are not the expected feed', async () => {
    const fetchJson = vi.fn().mockResolvedValue({ unexpected: true });
    await expect(new ItunesPodcastRepository(fetchJson).getTopPodcasts()).rejects.toThrow(
      /unexpected response shape/i,
    );
  });
});
