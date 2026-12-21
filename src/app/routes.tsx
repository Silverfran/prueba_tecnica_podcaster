import type { RouteObject } from 'react-router';

import { MainLayout } from '@/ui/layouts/MainLayout/MainLayout';
import { PodcastLayout } from '@/ui/layouts/PodcastLayout/PodcastLayout';
import { EpisodePage } from '@/ui/pages/EpisodePage/EpisodePage';
import { HomePage } from '@/ui/pages/HomePage/HomePage';
import { NotFoundPage } from '@/ui/pages/NotFoundPage/NotFoundPage';
import { PodcastPage } from '@/ui/pages/PodcastPage/PodcastPage';

/**
 * Tabla de rutas compartida por el router del navegador (app) y el de memoria (tests).
 * URLs limpias, sin hash, como pide el enunciado. Las vistas de podcast y de episodio
 * cuelgan de PodcastLayout, que es quien tiene la barra lateral comun.
 */
export const routes: RouteObject[] = [
  {
    element: <MainLayout />,
    children: [
      { index: true, element: <HomePage /> },
      {
        path: 'podcast/:podcastId',
        element: <PodcastLayout />,
        children: [
          { index: true, element: <PodcastPage /> },
          { path: 'episode/:episodeId', element: <EpisodePage /> },
        ],
      },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
];
