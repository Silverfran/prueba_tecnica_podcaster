import { createContext } from 'react';

/** Marca el inicio de una carga; la funcion que devuelve se llama cuando termina. */
export type StartLoading = () => () => void;

const noop = () => undefined;

/**
 * Dos contextos a proposito: los hooks de datos solo necesitan la funcion de inicio, que es
 * estable, asi no se vuelven a renderizar cuando cambia el estado de carga. Solo el
 * indicador se suscribe al estado. Sin provider, las cargas simplemente no se registran.
 */
export const StartLoadingContext = createContext<StartLoading>(() => noop);
export const IsLoadingContext = createContext(false);
