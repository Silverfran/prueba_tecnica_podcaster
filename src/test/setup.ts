import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterAll, afterEach, beforeAll } from 'vitest';

import { server } from './msw/server';

// Una request sin handler hace fallar el test: ningun test puede llamar a la red real por accidente.
beforeAll(() => {
  server.listen({ onUnhandledFrame: 'error' });
});
// Cada test arranca limpio: sin handlers sobreescritos, sin DOM previo y sin cache guardada.
afterEach(() => {
  server.resetHandlers();
  cleanup();
  localStorage.clear();
});
afterAll(() => {
  server.close();
});
