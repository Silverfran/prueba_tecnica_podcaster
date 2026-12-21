import { useEffect, useState } from 'react';

export type AsyncData<T> =
  { status: 'loading' } | { status: 'success'; data: T } | { status: 'error'; error: Error };

interface Settled<T> {
  load: () => Promise<T>;
  state: AsyncData<T>;
}

function toError(value: unknown): Error {
  return value instanceof Error ? value : new Error(String(value));
}

/**
 * Ejecuta `load` y expone su estado como una union discriminada.
 * `load` debe ser estable (envuelto en useCallback): una funcion nueva significa datos nuevos.
 *
 * El resultado guarda que `load` lo produjo: si `load` cambia, el hook informa "loading" de
 * inmediato en vez de mostrar por un instante los datos del recurso anterior. Las respuestas
 * que llegan despues de desmontar o de cambiar de recurso se ignoran.
 *
 * Como pide el enunciado, los errores se registran en consola con su traza.
 */
export function useAsyncData<T>(load: () => Promise<T>): AsyncData<T> {
  const [settled, setSettled] = useState<Settled<T> | null>(null);

  useEffect(() => {
    let isCurrent = true;
    load().then(
      (data) => {
        if (isCurrent) setSettled({ load, state: { status: 'success', data } });
      },
      (reason: unknown) => {
        const error = toError(reason);
        console.error(error);
        if (isCurrent) setSettled({ load, state: { status: 'error', error } });
      },
    );
    return () => {
      isCurrent = false;
    };
  }, [load]);

  return settled?.load === load ? settled.state : { status: 'loading' };
}
