import { act, renderHook } from '@testing-library/react';
import { useContext } from 'react';
import { describe, expect, it } from 'vitest';

import { IsLoadingContext, StartLoadingContext } from '@/application/context/LoadingContext';

import { LoadingProvider } from './LoadingProvider';

const notStarted = () => {
  throw new Error('load was not started');
};

function renderLoading() {
  return renderHook(
    () => ({ start: useContext(StartLoadingContext), isLoading: useContext(IsLoadingContext) }),
    { wrapper: LoadingProvider },
  );
}

describe('LoadingProvider', () => {
  it('stays loading until every load has ended', () => {
    const { result } = renderLoading();
    expect(result.current.isLoading).toBe(false);

    let endFirst: () => void = notStarted;
    let endSecond: () => void = notStarted;
    act(() => {
      endFirst = result.current.start();
      endSecond = result.current.start();
    });
    expect(result.current.isLoading).toBe(true);

    act(endFirst);
    expect(result.current.isLoading).toBe(true);

    act(endSecond);
    expect(result.current.isLoading).toBe(false);
  });

  it('ignores ending the same load twice', () => {
    const { result } = renderLoading();
    let endFirst: () => void = notStarted;
    act(() => {
      endFirst = result.current.start();
      result.current.start();
    });

    act(() => {
      endFirst();
      endFirst();
    });

    expect(result.current.isLoading).toBe(true);
  });
});
