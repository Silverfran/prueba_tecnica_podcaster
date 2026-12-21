import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { renderWithRouter } from '@/test/renderWithRouter';

describe('EpisodePage', () => {
  it('shows the episode title, its description as HTML and an audio player', async () => {
    const { container } = renderWithRouter('/podcast/2/episode/101');

    expect(await screen.findByRole('heading', { name: 'Wilco - Magnetized' })).toBeInTheDocument();
    expect(screen.getByText('Wilco - Magnetized', { selector: 'b' })).toBeInTheDocument();
    expect(screen.queryByText(/<b>/)).not.toBeInTheDocument();

    const audio = container.querySelector('audio');
    expect(audio).toHaveAttribute('src', 'https://example.com/2/101.mp3');
    expect(audio).toHaveAttribute('controls');
  });

  it('keeps the same sidebar, linking back to the podcast', async () => {
    renderWithRouter('/podcast/2/episode/101');

    const aside = await screen.findByRole('complementary', { name: 'Podcast' });
    expect(within(aside).getByRole('link', { name: 'Song Exploder' })).toHaveAttribute(
      'href',
      '/podcast/2',
    );
    expect(within(aside).getByRole('link', { name: 'by Song Exploder' })).toHaveAttribute(
      'href',
      '/podcast/2',
    );
  });

  it('strips dangerous HTML from descriptions and keeps safe links', async () => {
    const { container } = renderWithRouter('/podcast/2/episode/103');

    await screen.findByRole('heading', { name: 'Clipping - Work Work' });
    expect(container.querySelector('script')).toBeNull();
    expect(container.querySelector('[onerror]')).toBeNull();
    expect(screen.getByRole('link', { name: 'Sponsor' })).toHaveAttribute('target', '_blank');
  });

  it('tells the user when the episode is not in the podcast', async () => {
    renderWithRouter('/podcast/2/episode/999');

    expect(await screen.findByRole('alert')).toHaveTextContent(/not among the latest episodes/i);
    expect(screen.getByRole('link', { name: 'See all episodes' })).toHaveAttribute(
      'href',
      '/podcast/2',
    );
  });
});
