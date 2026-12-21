import { http, HttpResponse, type RequestHandler } from 'msw';

import { sameOriginProxy } from '@/infrastructure/api/corsProxy';
import { TOP_PODCASTS_URL } from '@/infrastructure/api/itunesEndpoints';

import { topPodcastsFixture } from '../fixtures/topPodcasts';

/** URL que la app pide para un recurso de iTunes, a traves de la ruta propia /itunes. */
export const itunesRoute = (itunesUrl: string) => sameOriginProxy.buildUrl(itunesUrl);

export const TOP_PODCASTS_ROUTE = itunesRoute(TOP_PODCASTS_URL);
export const ALL_ORIGINS_URL = 'https://api.allorigins.win/get';

/**
 * Handlers de red por defecto, compartidos por todos los tests. Cada test puede
 * sobreescribirlos con server.use(...) para cubrir errores o contar peticiones.
 */
export const handlers: RequestHandler[] = [
  http.get(TOP_PODCASTS_ROUTE, () => HttpResponse.json(topPodcastsFixture)),
];
