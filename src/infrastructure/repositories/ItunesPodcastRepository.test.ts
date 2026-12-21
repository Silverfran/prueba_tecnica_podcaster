import { describe, expect, it, vi } from 'vitest';

import { PodcastNotFoundError } from '@/domain/errors';
import { emptyLookupFixture, podcastLookupFixture } from '@/test/fixtures/podcastLookup';
import { topPodcastsFixture } from '@/test/fixtures/topPodcasts';

import { podcastLookupUrl, TOP_PODCASTS_URL } from '../api/itunesEndpoints';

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

  it('looks up a podcast with its episodes', async () => {
    const fetchJson = vi.fn().mockResolvedValue(podcastLookupFixture);
    const detail = await new ItunesPodcastRepository(fetchJson).getPodcastDetail('2');

    expect(fetchJson).toHaveBeenCalledWith(podcastLookupUrl('2'));
    expect(detail.episodeCount).toBe(66);
    expect(detail.episodes).toHaveLength(3);
  });

  it('rejects with PodcastNotFoundError for an unknown podcast', async () => {
    const fetchJson = vi.fn().mockResolvedValue(emptyLookupFixture);
    await expect(new ItunesPodcastRepository(fetchJson).getPodcastDetail('999')).rejects.toThrow(
      PodcastNotFoundError,
    );
  });
});
