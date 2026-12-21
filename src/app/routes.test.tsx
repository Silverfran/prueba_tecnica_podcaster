import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { renderWithRouter } from '@/test/renderWithRouter';

describe('routing', () => {
  it('renders the home view at /', () => {
    renderWithRouter('/');
    expect(screen.getByRole('heading', { name: /top music podcasts/i })).toBeInTheDocument();
  });

  it('supports deep links to an episode', async () => {
    renderWithRouter('/podcast/2/episode/101');
    expect(
      await screen.findByRole('heading', { name: /episode 101 of song exploder/i }),
    ).toBeInTheDocument();
  });

  it('navigates home when clicking the app title', async () => {
    const { router } = renderWithRouter('/podcast/2');
    await userEvent.click(screen.getByRole('link', { name: 'Podcaster' }));
    expect(router.state.location.pathname).toBe('/');
  });

  it('renders a not-found view for unknown URLs', () => {
    renderWithRouter('/does/not/exist');
    expect(screen.getByRole('heading', { name: /page not found/i })).toBeInTheDocument();
  });
});
