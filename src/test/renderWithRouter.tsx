import { render } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';

import { PodcastRepositoryProvider } from '@/app/providers/PodcastRepositoryProvider';
import { routes } from '@/app/routes';

/**
 * Renderiza la app real (tabla de rutas + repositorio real) en una URL dada. La red la
 * simula MSW, asi que se ejecuta todo el stack: hooks, cache y cliente de la API.
 */
export function renderWithRouter(initialPath = '/') {
  const router = createMemoryRouter(routes, { initialEntries: [initialPath] });
  return {
    router,
    ...render(
      <PodcastRepositoryProvider>
        <RouterProvider router={router} />
      </PodcastRepositoryProvider>,
    ),
  };
}
