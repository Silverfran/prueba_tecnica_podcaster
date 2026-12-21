import type { Podcast } from '@/domain/models/Podcast';
import type { PodcastRepository } from '@/domain/repositories/PodcastRepository';

import type { JsonFetcher } from '../api/fetchJson';
import { TOP_PODCASTS_URL } from '../api/itunesEndpoints';
import { isTopPodcastsResponse } from '../api/itunesTypes';
import { mapTopPodcastEntry } from '../mappers/podcastMapper';

/** Implementacion del repositorio sobre la API de iTunes. El fetcher se inyecta para poder testearla. */
export class ItunesPodcastRepository implements PodcastRepository {
  private readonly fetchJson: JsonFetcher;

  constructor(fetchJson: JsonFetcher) {
    this.fetchJson = fetchJson;
  }

  async getTopPodcasts(): Promise<Podcast[]> {
    const response = await this.fetchJson(TOP_PODCASTS_URL);
    if (!isTopPodcastsResponse(response)) {
      throw new Error('Unexpected response shape from the iTunes top podcasts feed');
    }
    return (response.feed.entry ?? []).map(mapTopPodcastEntry);
  }
}
