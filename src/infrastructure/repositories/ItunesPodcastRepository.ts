import type { Podcast } from '@/domain/models/Podcast';
import type { PodcastDetail } from '@/domain/models/PodcastDetail';
import type { PodcastRepository } from '@/domain/repositories/PodcastRepository';

import type { JsonFetcher } from '../api/fetchJson';
import { podcastLookupUrl, TOP_PODCASTS_URL } from '../api/itunesEndpoints';
import { isPodcastLookupResponse, isTopPodcastsResponse } from '../api/itunesTypes';
import { mapPodcastLookup } from '../mappers/podcastDetailMapper';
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

  async getPodcastDetail(podcastId: string): Promise<PodcastDetail> {
    const response = await this.fetchJson(podcastLookupUrl(podcastId));
    if (!isPodcastLookupResponse(response)) {
      throw new Error(`Unexpected response shape from the iTunes lookup for podcast ${podcastId}`);
    }
    return mapPodcastLookup(response, podcastId);
  }
}
