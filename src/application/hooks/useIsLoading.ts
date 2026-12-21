import { useContext } from 'react';

import { IsLoadingContext } from '../context/LoadingContext';

/** Verdadero mientras alguna vista esta cargando los datos que necesita. */
export function useIsLoading(): boolean {
  return useContext(IsLoadingContext);
}
