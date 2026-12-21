import { screen, waitForElementToBeRemoved } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { delay, http, HttpResponse } from 'msw';
import { describe, expect, it } from 'vitest';

import { podcastLookupFixture } from '@/test/fixtures/podcastLookup';
import { LOOKUP_ROUTE } from '@/test/msw/handlers';
import { server } from '@/test/msw/server';
import { renderWithRouter } from '@/test/renderWithRouter';

const indicator = () => screen.queryByRole('status', { name: 'Loading' });

describe('NavigationIndicator', () => {
  it('shows in the header while the first view loads, then disappears', async () => {
    renderWithRouter('/');

    expect(indicator()).toBeInTheDocument();
    expect(screen.getByRole('banner')).toContainElement(indicator());

    await waitForElementToBeRemoved(indicator);
    expect(await screen.findByRole('list')).toBeInTheDocument();
  });

  it('shows during a client-side navigation until the new view is ready', async () => {
    server.use(
      http.get(LOOKUP_ROUTE, async () => {
        await delay(100);
        return HttpResponse.json(podcastLookupFixture);
      }),
    );
    const user = userEvent.setup();
    renderWithRouter('/');
    await waitForElementToBeRemoved(indicator);

    await user.click(await screen.findByRole('link', { name: /song exploder/i }));

    expect(indicator()).toBeInTheDocument();
    expect(await screen.findByRole('heading', { name: 'Episodes: 66' })).toBeInTheDocument();
    expect(indicator()).not.toBeInTheDocument();
  });
});
