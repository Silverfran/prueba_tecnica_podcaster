import { useContext, useEffect, useState } from 'react';

import { StartLoadingContext } from '../context/LoadingContext';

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
 *
 * Cada carga se informa al LoadingContext, que controla el indicador de navegacion de la cabecera.
 */
export function useAsyncData<T>(load: () => Promise<T>): AsyncData<T> {
  const [settled, setSettled] = useState<Settled<T> | null>(null);
  const startLoading = useContext(StartLoadingContext);

  useEffect(() => {
    let isCurrent = true;
    const endLoading = startLoading();
    load().then(
      (data) => {
        // En el mismo ciclo que endLoading: la vista nueva y el indicador oculto se pintan juntos.
        if (isCurrent) setSettled({ load, state: { status: 'success', data } });
        endLoading();
      },
      (reason: unknown) => {
        const error = toError(reason);
        console.error(error);
        if (isCurrent) setSettled({ load, state: { status: 'error', error } });
        endLoading();
      },
    );
    return () => {
      isCurrent = false;
      endLoading();
    };
  }, [load, startLoading]);

  return settled?.load === load ? settled.state : { status: 'loading' };
}
