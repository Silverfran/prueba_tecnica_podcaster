import type { RequestHandler } from 'msw';

/**
 * Handlers de red por defecto, compartidos por todos los tests. Los de iTunes se
 * agregan cuando exista el cliente de la API; cada test puede sobreescribirlos con
 * server.use(...) para cubrir casos borde.
 */
export const handlers: RequestHandler[] = [];
