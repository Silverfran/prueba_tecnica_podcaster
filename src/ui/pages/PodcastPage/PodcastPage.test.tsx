import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { describe, expect, it, vi } from 'vitest';

import { PodcastNotFoundError } from '@/domain/errors';
import { podcastLookupFixture } from '@/test/fixtures/podcastLookup';
import { topPodcastsFixture } from '@/test/fixtures/topPodcasts';
import { LOOKUP_ROUTE, TOP_PODCASTS_ROUTE } from '@/test/msw/handlers';
import { server } from '@/test/msw/server';
import { renderWithRouter } from '@/test/renderWithRouter';

const sidebar = async () => screen.findByRole('complementary', { name: 'Podcast' });
const episodeRows = () => within(screen.getByRole('table')).getAllByRole('row').slice(1);

describe('PodcastPage', () => {
  it('shows the sidebar with image, title, author and description', async () => {
    renderWithRouter('/podcast/2');

    const aside = await sidebar();
    expect(within(aside).getByRole('link', { name: 'Song Exploder' })).toHaveAttribute(
      'href',
      '/podcast/2',
    );
    expect(within(aside).getByRole('link', { name: 'by Song Exploder' })).toBeInTheDocument();
    expect(within(aside).getByText('Musicians take apart their songs.')).toBeInTheDocument();
  });

  it('shows the total episode count and the episodes, newest first', async () => {
    renderWithRouter('/podcast/2');

    expect(await screen.findByRole('heading', { name: 'Episodes: 66' })).toBeInTheDocument();
    const rows = episodeRows().map((row) =>
      within(row)
        .getAllByRole('cell')
        .map((cell) => cell.textContent),
    );
    expect(rows).toEqual([
      ['KT Tunstall - Suddenly I See', '1/3/2016', '1:02:03'],
      ['Clipping - Work Work', '18/2/2016', '-'],
      ['Wilco - Magnetized', '3/12/2015', '14:03'],
    ]);
  });

  it('navigates to the episode when its title is clicked', async () => {
    const user = userEvent.setup();
    const { router } = renderWithRouter('/podcast/2');

    await user.click(await screen.findByRole('link', { name: 'Wilco - Magnetized' }));

    expect(router.state.location.pathname).toBe('/podcast/2/episode/101');
  });

  it('tells the user when the podcast does not exist and logs the error', async () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    renderWithRouter('/podcast/999');

    expect(await screen.findByRole('alert')).toHaveTextContent(/does not exist/i);
    expect(consoleError).toHaveBeenCalledWith(expect.any(PodcastNotFoundError));
  });

  it('requests the detail once and serves it from the cache afterwards', async () => {
    let lookups = 0;
    server.use(
      http.get(LOOKUP_ROUTE, () => {
        lookups += 1;
        return HttpResponse.json(podcastLookupFixture);
      }),
    );

    const first = renderWithRouter('/podcast/2');
    await screen.findByRole('table');
    first.unmount();

    renderWithRouter('/podcast/2');
    await screen.findByRole('table');
    expect(lookups).toBe(1);
  });

  it('reuses the cached top podcasts when coming from the home view', async () => {
    let topRequests = 0;
    server.use(
      http.get(TOP_PODCASTS_ROUTE, () => {
        topRequests += 1;
        return HttpResponse.json(topPodcastsFixture);
      }),
    );
    const user = userEvent.setup();
    renderWithRouter('/');

    await user.click(await screen.findByRole('link', { name: /song exploder/i }));

    expect(await screen.findByRole('heading', { name: 'Episodes: 66' })).toBeInTheDocument();
    expect(topRequests).toBe(1);
  });
});
