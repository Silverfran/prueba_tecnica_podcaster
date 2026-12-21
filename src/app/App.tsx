import { createBrowserRouter, RouterProvider } from 'react-router';

import { PodcastRepositoryProvider } from './providers/PodcastRepositoryProvider';
import { routes } from './routes';

const router = createBrowserRouter(routes);

export function App() {
  return (
    <PodcastRepositoryProvider>
      <RouterProvider router={router} />
    </PodcastRepositoryProvider>
  );
}
