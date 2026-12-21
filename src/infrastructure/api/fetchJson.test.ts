import { delay, http, HttpResponse } from 'msw';
import { describe, expect, it } from 'vitest';

import { server } from '@/test/msw/server';

import { allOriginsProxy, sameOriginProxy } from './corsProxy';
import { createJsonFetcher } from './fetchJson';

const target = 'https://itunes.apple.com/lookup?id=1';
const sameOriginUrl = sameOriginProxy.buildUrl(target).split('?')[0] ?? '';
const allOriginsUrl = 'https://api.allorigins.win/get';
const fetchJson = createJsonFetcher([sameOriginProxy, allOriginsProxy], { timeoutMs: 50 });

describe('sameOriginProxy', () => {
  it('maps an iTunes URL onto the /itunes path of the current origin', () => {
    expect(sameOriginProxy.buildUrl(target)).toBe(`${window.location.origin}/itunes/lookup?id=1`);
  });

  it('refuses URLs from other origins', () => {
    expect(() => sameOriginProxy.buildUrl('https://example.com/data')).toThrow();
  });
});

describe('createJsonFetcher', () => {
  it('uses the first proxy when it works', async () => {
    server.use(http.get(sameOriginUrl, () => HttpResponse.json({ via: 'same-origin' })));

    await expect(fetchJson(target)).resolves.toEqual({ via: 'same-origin' });
  });

  it('falls back to the next proxy when one returns an error status', async () => {
    server.use(
      http.get(sameOriginUrl, () => new HttpResponse(null, { status: 404 })),
      http.get(allOriginsUrl, ({ request }) => {
        const proxied = new URL(request.url).searchParams.get('url');
        return HttpResponse.json({ contents: JSON.stringify({ via: 'allorigins', proxied }) });
      }),
    );

    await expect(fetchJson(target)).resolves.toEqual({ via: 'allorigins', proxied: target });
  });

  it('falls back when a proxy answers with something that is not JSON', async () => {
    server.use(
      http.get(sameOriginUrl, () => HttpResponse.html('<!doctype html><div id="root"></div>')),
      http.get(allOriginsUrl, () => HttpResponse.json({ contents: '{"ok":true}' })),
    );

    await expect(fetchJson(target)).resolves.toEqual({ ok: true });
  });

  it('gives up on a hanging proxy after the timeout and tries the next one', async () => {
    server.use(
      http.get(sameOriginUrl, async () => {
        await delay('infinite');
        return HttpResponse.json({});
      }),
      http.get(allOriginsUrl, () => HttpResponse.json({ contents: '{"ok":true}' })),
    );

    await expect(fetchJson(target)).resolves.toEqual({ ok: true });
  });

  it('rejects with every failure when all proxies fail', async () => {
    server.use(
      http.get(sameOriginUrl, () => new HttpResponse(null, { status: 502 })),
      http.get(allOriginsUrl, () => HttpResponse.json({ contents: null })),
    );

    const error: unknown = await fetchJson(target).catch((reason: unknown) => reason);

    expect(error).toBeInstanceOf(AggregateError);
    expect((error as AggregateError).errors).toHaveLength(2);
  });
});
