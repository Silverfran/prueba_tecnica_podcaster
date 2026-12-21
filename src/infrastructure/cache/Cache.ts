/** Almacen clave-valor con entradas que caducan. Los valores deben ser serializables a JSON. */
export interface Cache {
  /**
   * Devuelve el valor guardado, o `undefined` si no existe, caduco o no se puede leer.
   * El tipo es `unknown` a proposito: quien escribio el valor es quien sabe su forma.
   */
  get(key: string): unknown;
  set(key: string, value: unknown): void;
}

export const ONE_DAY_MS = 24 * 60 * 60 * 1000;
