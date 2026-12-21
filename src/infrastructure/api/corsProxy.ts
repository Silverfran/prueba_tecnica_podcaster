/**
 * Los endpoints de iTunes no envian cabeceras CORS, asi que el navegador necesita un
 * proxy. Cada proxy es un adaptador: agregar o cambiar uno no toca el cliente de la API.
 */
export interface CorsProxy {
  readonly name: string;
  /** URL que se pide en lugar de `targetUrl`. Lanza un error si el proxy no puede servirla. */
  buildUrl(targetUrl: string): string;
  /** Extrae el cuerpo original de la respuesta del proxy. */
  readBody(response: Response): Promise<string>;
}

const ITUNES_ORIGIN = 'https://itunes.apple.com';

/** Ruta que el propio servidor reenvia a Apple (ver vite.config.ts y vercel.json). */
export const ITUNES_PROXY_PATH = '/itunes';

/**
 * Opcion principal: peticiones al mismo origen bajo /itunes, reenviadas a Apple por el
 * servidor de Vite y por Vercel. La URL es absoluta para que tambien funcione en los tests.
 */
export const sameOriginProxy: CorsProxy = {
  name: 'same-origin',
  buildUrl: (targetUrl) => {
    if (!targetUrl.startsWith(ITUNES_ORIGIN)) {
      throw new Error(`The same-origin proxy only serves ${ITUNES_ORIGIN}: ${targetUrl}`);
    }
    return `${window.location.origin}${ITUNES_PROXY_PATH}${targetUrl.slice(ITUNES_ORIGIN.length)}`;
  },
  readBody: (response) => response.text(),
};

interface AllOriginsGetResponse {
  contents: string | null;
}

/**
 * Respaldo: allorigins.win, el proxy publico que sugiere el enunciado. Sirve cuando la app
 * se publica en un servidor estatico sin la ruta /itunes, pero es lento y a veces no responde.
 */
export const allOriginsProxy: CorsProxy = {
  name: 'allorigins',
  buildUrl: (targetUrl) => `https://api.allorigins.win/get?url=${encodeURIComponent(targetUrl)}`,
  readBody: async (response) => {
    const payload = (await response.json()) as AllOriginsGetResponse;
    if (typeof payload.contents !== 'string') {
      throw new Error('CORS proxy returned no contents for the requested URL');
    }
    return payload.contents;
  },
};
