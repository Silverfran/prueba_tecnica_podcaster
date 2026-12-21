import { describe, expect, it } from 'vitest';

import { PodcastNotFoundError } from '@/domain/errors';
import {
  emptyLookupFixture,
  podcastLookupFixture,
  SONG_EXPLODER_ID,
} from '@/test/fixtures/podcastLookup';

import { mapPodcastLookup } from './podcastDetailMapper';

describe('mapPodcastLookup', () => {
  const detail = mapPodcastLookup(podcastLookupFixture, SONG_EXPLODER_ID);

  it('maps the podcast from the first result, with its total episode count', () => {
    expect(detail.podcast).toEqual({
      id: SONG_EXPLODER_ID,
      title: 'Song Exploder',
      author: 'Song Exploder',
      imageUrl: 'https://example.com/2/600.jpg',
      description: '',
    });
    expect(detail.episodeCount).toBe(66);
  });

  it('lists only the episodes, never the podcast result itself', () => {
    expect(detail.episodes).toHaveLength(3);
    expect(detail.episodes.map(({ title }) => title)).not.toContain('Song Exploder');
  });

  it('orders episodes from newest to oldest', () => {
    expect(detail.episodes.map(({ id }) => id)).toEqual(['102', '103', '101']);
  });

  it('maps episode fields and keeps a missing duration as null', () => {
    expect(detail.episodes[0]).toEqual({
      id: '102',
      podcastId: SONG_EXPLODER_ID,
      title: 'KT Tunstall - Suddenly I See',
      publishedAt: '2016-03-01T08:00:00Z',
      durationMs: 3_723_000,
      description: '<p>About <b>KT Tunstall - Suddenly I See</b></p>',
      audioUrl: 'https://example.com/2/102.mp3',
    });
    expect(detail.episodes[1]?.durationMs).toBeNull();
  });

  it('throws PodcastNotFoundError when the lookup has no podcast', () => {
    expect(() => mapPodcastLookup(emptyLookupFixture, '999')).toThrow(PodcastNotFoundError);
  });
});
