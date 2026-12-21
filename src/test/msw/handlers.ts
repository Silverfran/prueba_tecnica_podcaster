import { http, HttpResponse, type RequestHandler } from 'msw';

import { sameOriginProxy } from '@/infrastructure/api/corsProxy';
import { TOP_PODCASTS_URL } from '@/infrastructure/api/itunesEndpoints';

import {
  emptyLookupFixture,
  podcastLookupFixture,
  SONG_EXPLODER_ID,
} from '../fixtures/podcastLookup';
import { topPodcastsFixture } from '../fixtures/topPodcasts';

/** URL que la app pide para un recurso de iTunes, a traves de la ruta propia /itunes. */
export const itunesRoute = (itunesUrl: string) => sameOriginProxy.buildUrl(itunesUrl);

export const TOP_PODCASTS_ROUTE = itunesRoute(TOP_PODCASTS_URL);
export const LOOKUP_ROUTE = itunesRoute('https://itunes.apple.com/lookup');
export const ALL_ORIGINS_URL = 'https://api.allorigins.win/get';

/**
 * Handlers de red por defecto, compartidos por todos los tests. Cada test puede
 * sobreescribirlos con server.use(...) para cubrir errores o contar peticiones.
 */
export const handlers: RequestHandler[] = [
  http.get(TOP_PODCASTS_ROUTE, () => HttpResponse.json(topPodcastsFixture)),
  // Song Exploder (id 2) existe; cualquier otro id responde como iTunes ante un id desconocido.
  http.get(LOOKUP_ROUTE, ({ request }) => {
    const id = new URL(request.url).searchParams.get('id');
    return HttpResponse.json(id === SONG_EXPLODER_ID ? podcastLookupFixture : emptyLookupFixture);
  }),
];
