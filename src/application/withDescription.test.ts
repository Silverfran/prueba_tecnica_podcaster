import { describe, expect, it } from 'vitest';

import type { Podcast } from '@/domain/models/Podcast';
import type { PodcastDetail } from '@/domain/models/PodcastDetail';

import { withDescription } from './withDescription';

const podcast = (id: string, description: string): Podcast => ({
  id,
  title: 'Title',
  author: 'Author',
  imageUrl: '',
  description,
});

const detail = (description: string): PodcastDetail => ({
  podcast: podcast('2', description),
  episodeCount: 1,
  episodes: [],
});

describe('withDescription', () => {
  it('takes the description from the top-podcasts feed', () => {
    const result = withDescription(detail(''), [podcast('1', 'Other'), podcast('2', 'From feed')]);
    expect(result.podcast.description).toBe('From feed');
  });

  it('keeps the detail as is when the podcast is not in the feed', () => {
    const original = detail('');
    expect(withDescription(original, [podcast('1', 'Other')])).toBe(original);
  });

  it('never overwrites an existing description', () => {
    expect(withDescription(detail('Own'), [podcast('2', 'From feed')]).podcast.description).toBe(
      'Own',
    );
  });
});
