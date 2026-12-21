import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { describe, expect, it, vi } from 'vitest';

import { topPodcastsFixture } from '@/test/fixtures/topPodcasts';
import { ALL_ORIGINS_URL, TOP_PODCASTS_ROUTE } from '@/test/msw/handlers';
import { server } from '@/test/msw/server';
import { renderWithRouter } from '@/test/renderWithRouter';

const podcastLinks = async () => within(await screen.findByRole('list')).getAllByRole('link');
const count = () => screen.getByRole('status', { name: /podcasts$/ });

describe('HomePage', () => {
  it('lists the top podcasts with title, author and count', async () => {
    renderWithRouter('/');

    expect(await podcastLinks()).toHaveLength(3);
    expect(screen.getByText('Song Exploder', { selector: 'span' })).toBeInTheDocument();
    expect(screen.getAllByText('Author: NPR')).toHaveLength(2);
    expect(count()).toHaveTextContent('3');
  });

  it('filters instantly by title or author and updates the count', async () => {
    const user = userEvent.setup();
    renderWithRouter('/');
    await podcastLinks();
    const input = screen.getByRole('searchbox', { name: /filter podcasts/i });

    await user.type(input, 'npr');
    expect(await podcastLinks()).toHaveLength(2);
    expect(count()).toHaveTextContent('2');

    await user.clear(input);
    await user.type(input, 'exploder');
    expect(await podcastLinks()).toHaveLength(1);
  });

  it('tells the user when nothing matches', async () => {
    const user = userEvent.setup();
    renderWithRouter('/');
    await podcastLinks();

    await user.type(screen.getByRole('searchbox'), 'no such podcast');

    expect(screen.getByText(/no podcasts match/i)).toBeInTheDocument();
    expect(count()).toHaveTextContent('0');
  });

  it('navigates to the podcast detail when a podcast is clicked', async () => {
    const user = userEvent.setup();
    const { router } = renderWithRouter('/');

    await user.click(await screen.findByRole('link', { name: /song exploder/i }));

    expect(router.state.location.pathname).toBe('/podcast/2');
  });

  it('serves the list from the cache on the next visit instead of requesting it again', async () => {
    let requests = 0;
    server.use(
      http.get(TOP_PODCASTS_ROUTE, () => {
        requests += 1;
        return HttpResponse.json(topPodcastsFixture);
      }),
    );

    const first = renderWithRouter('/');
    await podcastLinks();
    first.unmount();

    renderWithRouter('/');
    expect(await podcastLinks()).toHaveLength(3);
    expect(requests).toBe(1);
  });

  it('logs the error and shows a short message when the list cannot be loaded', async () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    server.use(
      http.get(TOP_PODCASTS_ROUTE, () => new HttpResponse(null, { status: 500 })),
      http.get(ALL_ORIGINS_URL, () => new HttpResponse(null, { status: 500 })),
    );

    renderWithRouter('/');

    expect(await screen.findByRole('alert')).toHaveTextContent(/could not be loaded/i);
    expect(consoleError).toHaveBeenCalled();
  });
});
