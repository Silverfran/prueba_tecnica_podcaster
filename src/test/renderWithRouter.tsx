import { render } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';

import { routes } from '@/app/routes';

/** Renderiza la tabla de rutas real en una URL dada. Los providers se agregan aqui a medida que existan. */
export function renderWithRouter(initialPath = '/') {
  const router = createMemoryRouter(routes, { initialEntries: [initialPath] });
  return { router, ...render(<RouterProvider router={router} />) };
}
