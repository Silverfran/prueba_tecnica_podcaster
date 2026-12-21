import type { CorsProxy } from './corsProxy';
import { HttpError } from './HttpError';

export type JsonFetcher = (url: string) => Promise<unknown>;

interface JsonFetcherOptions {
  /** Limite por intento, para que un proxy colgado no deje la app esperando para siempre. */
  timeoutMs?: number;
}

const DEFAULT_TIMEOUT_MS = 8000;

async function fetchThrough(proxy: CorsProxy, url: string, timeoutMs: number): Promise<unknown> {
  const proxiedUrl = proxy.buildUrl(url);
  // La senal de timeout tambien cubre la lectura del cuerpo, no solo las cabeceras.
  const response = await fetch(proxiedUrl, { signal: AbortSignal.timeout(timeoutMs) });
  if (!response.ok) throw new HttpError(response.status, proxiedUrl);
  const body = await proxy.readBody(response);
  return JSON.parse(body) as unknown;
}

/**
 * Pide una URL de terceros como JSON probando cada proxy en orden hasta que uno funcione.
 * Un intento falla por error de red, timeout, estado no 2xx o un cuerpo que no es JSON
 * (por ejemplo el index.html de un servidor estatico).
 *
 * Devuelve `unknown`: quien lo llama valida la forma antes de confiar en los datos.
 */
export function createJsonFetcher(
  proxies: readonly CorsProxy[],
  { timeoutMs = DEFAULT_TIMEOUT_MS }: JsonFetcherOptions = {},
): JsonFetcher {
  return async (url) => {
    const failures: unknown[] = [];
    for (const proxy of proxies) {
      try {
        return await fetchThrough(proxy, url, timeoutMs);
      } catch (error) {
        failures.push(error);
      }
    }
    throw new AggregateError(
      failures,
      `Could not fetch ${url} through any proxy (${proxies.map(({ name }) => name).join(', ')})`,
    );
  };
}
