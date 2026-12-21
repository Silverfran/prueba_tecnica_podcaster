import type { RouteObject } from 'react-router';

import { MainLayout } from '@/ui/layouts/MainLayout/MainLayout';
import { EpisodePage } from '@/ui/pages/EpisodePage/EpisodePage';
import { HomePage } from '@/ui/pages/HomePage/HomePage';
import { NotFoundPage } from '@/ui/pages/NotFoundPage/NotFoundPage';
import { PodcastPage } from '@/ui/pages/PodcastPage/PodcastPage';

/**
 * Tabla de rutas compartida por el router del navegador (app) y el de memoria (tests).
 * URLs limpias, sin hash, como pide el enunciado.
 */
export const routes: RouteObject[] = [
  {
    element: <MainLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'podcast/:podcastId', element: <PodcastPage /> },
      { path: 'podcast/:podcastId/episode/:episodeId', element: <EpisodePage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
];
