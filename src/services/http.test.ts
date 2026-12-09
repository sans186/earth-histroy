import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { NETWORK, YEAR_MAX, YEAR_MIN, YEAR_WINDOW } from '@/config';
import { clearEventCache, loadEventWindow } from '@/services/data';
import {
  DataFetchError,
  currentFailures,
  fetchJson,
  fetchOptionalJson,
  resetFailures,
} from '@/services/http';

/** Build a real Response so the module exercises its normal `res` path. */
function jsonResponse(
  body: unknown,
  init: { status?: number; headers?: Record<string, string> } = {},
): Response {
  return new Response(body === null ? null : JSON.stringify(body), {
    status: init.status ?? 200,
    headers: { 'content-type': 'application/json', ...init.headers },
  });
}

/**
 * What vite preview and Cloudflare Pages answer for a path with no file: the
 * app shell with a 200, instead of a 404.
 */
function fallbackPageResponse(): Response {
  return new Response('<!doctype html><html><body><div id="app"></div></body></html>', {
    status: 200,
    headers: { 'content-type': 'text/html; charset=utf-8' },
  });
}

beforeEach(() => {
  resetFailures();
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  vi.useRealTimers();
});

describe('fetchJson', () => {
  it('parses JSON from a 2xx response without retrying', async () => {
    const fetchMock = vi.fn(async () => jsonResponse({ year: 1912 }));
    vi.stubGlobal('fetch', fetchMock);

    await expect(fetchJson<{ year: number }>('/events/1912.json')).resolves.toEqual({
      year: 1912,
    });
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(currentFailures()).toEqual([]);
  });

  it('retries a 5xx with backoff and then succeeds', async () => {
    vi.useFakeTimers();
    // A fixed 0.5 jitter factor means the delay equals the computed backoff.
    vi.spyOn(Math, 'random').mockReturnValue(0.5);

    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(jsonResponse(null, { status: 500 }))
      .mockResolvedValueOnce(jsonResponse(null, { status: 503 }))
      .mockResolvedValue(jsonResponse({ ok: true }));
    vi.stubGlobal('fetch', fetchMock);

    const pending = fetchJson<{ ok: boolean }>('/data.json');
    await vi.advanceTimersByTimeAsync(0);
    expect(fetchMock).toHaveBeenCalledTimes(1);

    await vi.advanceTimersByTimeAsync(NETWORK.backoffBaseMs);
    expect(fetchMock).toHaveBeenCalledTimes(2);

    await vi.advanceTimersByTimeAsync(NETWORK.backoffBaseMs * 2);
    await expect(pending).resolves.toEqual({ ok: true });
    expect(fetchMock).toHaveBeenCalledTimes(3);
    expect(currentFailures()).toEqual([]);
  });

  it('gives up after the retry budget and reports a network failure', async () => {
    vi.useFakeTimers();
    vi.spyOn(Math, 'random').mockReturnValue(0.5);

    const fetchMock = vi.fn(async () => {
      throw new TypeError('Failed to fetch');
    });
    vi.stubGlobal('fetch', fetchMock);

    const pending = fetchJson('/offline.json', { retries: 1 }).catch((error) => error);
    await vi.advanceTimersByTimeAsync(NETWORK.backoffBaseMs);

    const error = await pending;
    expect(error).toBeInstanceOf(DataFetchError);
    expect((error as DataFetchError).record).toMatchObject({
      kind: 'network',
      status: null,
      attempts: 2,
    });
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(currentFailures()).toHaveLength(1);
  });

  it('caps Retry-After at backoffMaxMs instead of honouring an hour-long wait', async () => {
    vi.useFakeTimers();
    vi.spyOn(Math, 'random').mockReturnValue(0.5);

    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(
        jsonResponse(null, { status: 429, headers: { 'retry-after': '3600' } }),
      )
      .mockResolvedValue(jsonResponse({ ok: true }));
    vi.stubGlobal('fetch', fetchMock);

    const pending = fetchJson<{ ok: boolean }>('/slow.json');
    await vi.advanceTimersByTimeAsync(0);
    expect(fetchMock).toHaveBeenCalledTimes(1);

    // The server asked for 3 600 000 ms; the cap is 4 000 ms.
    await vi.advanceTimersByTimeAsync(NETWORK.backoffMaxMs - 1);
    expect(fetchMock).toHaveBeenCalledTimes(1);

    await vi.advanceTimersByTimeAsync(1);
    await expect(pending).resolves.toEqual({ ok: true });
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('honours a date-valued Retry-After instead of falling back to backoff', async () => {
    // 1.5 s ahead of the fake clock: further than the 350 ms exponential base,
    // and short enough that the 4 s cap does not mask what was parsed.
    vi.useFakeTimers({ now: new Date('2015-10-21T07:27:58.500Z') });
    vi.spyOn(Math, 'random').mockReturnValue(0.5);

    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(
        jsonResponse(null, {
          status: 429,
          headers: { 'retry-after': 'Wed, 21 Oct 2015 07:28:00 GMT' },
        }),
      )
      .mockResolvedValue(jsonResponse({ ok: true }));
    vi.stubGlobal('fetch', fetchMock);

    const pending = fetchJson<{ ok: boolean }>('/dated.json');
    await vi.advanceTimersByTimeAsync(0);
    expect(fetchMock).toHaveBeenCalledTimes(1);

    await vi.advanceTimersByTimeAsync(1_499);
    expect(fetchMock).toHaveBeenCalledTimes(1);

    await vi.advanceTimersByTimeAsync(1);
    await expect(pending).resolves.toEqual({ ok: true });
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('aborts a hanging request at timeoutMs and reports kind=timeout', async () => {
    vi.useFakeTimers();

    const fetchMock = vi.fn(
      (_url: string, init?: RequestInit) =>
        new Promise<Response>((_resolve, reject) => {
          init?.signal?.addEventListener('abort', () => {
            reject(new DOMException('Aborted', 'AbortError'));
          });
        }),
    );
    vi.stubGlobal('fetch', fetchMock);

    const pending = fetchJson('/hang.json', { timeoutMs: 1000, retries: 0 }).catch(
      (error) => error,
    );
    await vi.advanceTimersByTimeAsync(1000);

    const error = await pending;
    expect(error).toBeInstanceOf(DataFetchError);
    expect((error as DataFetchError).record).toMatchObject({
      kind: 'timeout',
      status: null,
      attempts: 1,
    });
    expect((error as DataFetchError).record.message).toContain('1000');
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('treats an allowed 404 as definitive: no retry, no failure banner', async () => {
    const fetchMock = vi.fn(async () => jsonResponse(null, { status: 404 }));
    vi.stubGlobal('fetch', fetchMock);

    await expect(
      fetchJson('/events/1500.json', { allowMissing: true }),
    ).rejects.toBeInstanceOf(DataFetchError);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(currentFailures()).toEqual([]);
  });

  it('treats a 200 text/html fallback as a missing file when a miss is allowed', async () => {
    const fetchMock = vi.fn(async () => fallbackPageResponse());
    vi.stubGlobal('fetch', fetchMock);

    const error = await fetchJson('/events/2027.json', { allowMissing: true }).catch((e) => e);
    expect(error).toBeInstanceOf(DataFetchError);
    // The rest of the codebase handles a miss by status, so the fallback page is
    // reported in the same shape a real 404 arrives in.
    expect((error as DataFetchError).record).toMatchObject({ kind: 'http', status: 404 });
    // A page will never turn into JSON: retrying it only delays the timeline.
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(currentFailures()).toEqual([]);
  });

  it('still retries and reports a 200 text/html fallback for a strict caller', async () => {
    vi.useFakeTimers();
    vi.spyOn(Math, 'random').mockReturnValue(0.5);

    const fetchMock = vi.fn(async () => fallbackPageResponse());
    vi.stubGlobal('fetch', fetchMock);

    const pending = fetchJson('/search-index.json', { retries: 1 }).catch((e) => e);
    await vi.advanceTimersByTimeAsync(NETWORK.backoffBaseMs);

    const error = await pending;
    // A caller that asked for a required file must still hear about a page that
    // is not the file: the missing-file rule is scoped to allowMissing.
    expect((error as DataFetchError).record).toMatchObject({
      kind: 'parse',
      status: 200,
      attempts: 2,
    });
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(currentFailures()).toHaveLength(1);
  });

  it('fetchOptionalJson degrades to the fallback but reports the failure', async () => {
    vi.useFakeTimers();
    vi.spyOn(Math, 'random').mockReturnValue(0.5);
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => jsonResponse(null, { status: 500 })),
    );

    const pending = fetchOptionalJson('/enhancement.json', { items: [] as string[] }, { retries: 0 });
    await vi.advanceTimersByTimeAsync(0);

    await expect(pending).resolves.toEqual({ data: { items: [] }, ok: false });
    expect(currentFailures()).toHaveLength(1);
  });

  it('refuses a request once the wait queue is full instead of queueing it', async () => {
    vi.useFakeTimers();

    // Every granted request hangs, so the slots stay taken and the queued
    // callers never move: the queue is the only thing under test here.
    const fetchMock = vi.fn(
      (_url: string, init?: RequestInit) =>
        new Promise<Response>((_resolve, reject) => {
          init?.signal?.addEventListener('abort', () => {
            reject(new DOMException('Aborted', 'AbortError'));
          });
        }),
    );
    vi.stubGlobal('fetch', fetchMock);

    for (let i = 0; i < NETWORK.maxConcurrent; i += 1) {
      void fetchJson(`/slot-${i}.json`, { retries: 0 }).catch(() => undefined);
    }
    await vi.advanceTimersByTimeAsync(0);
    expect(fetchMock).toHaveBeenCalledTimes(NETWORK.maxConcurrent);

    const queueLimit = NETWORK.maxConcurrent * 3;
    for (let i = 0; i < queueLimit; i += 1) {
      void fetchJson(`/queued-${i}.json`, { retries: 0 }).catch(() => undefined);
    }
    await vi.advanceTimersByTimeAsync(0);
    // Full queue, but not past the limit: nothing is refused yet.
    expect(fetchMock).toHaveBeenCalledTimes(NETWORK.maxConcurrent);

    const overflow = await fetchJson('/overflow.json', { retries: 0 }).catch((error) => error);
    expect(overflow).toBeInstanceOf(Error);
    expect((overflow as Error).name).toBe('QueueFullError');
    expect((overflow as Error).message).toContain('queue is full');
    expect(fetchMock).toHaveBeenCalledTimes(NETWORK.maxConcurrent);

    // Drain the fake clock so the abandoned waits release their slots and no
    // later test inherits a saturated semaphore.
    await vi.advanceTimersByTimeAsync(NETWORK.timeoutMs + 1);
  });
});

describe('loadEventWindow', () => {
  /**
   * The file URLs one window asks for, in year order.
   *
   * The request layer is left real: this is the only way to assert the set of
   * URLs the loader actually issues, which is what the regression was about.
   */
  async function requestedYears(year: number): Promise<number[]> {
    const urls: string[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string) => {
        urls.push(String(url));
        return jsonResponse({ events: [] });
      }),
    );
    clearEventCache();
    await loadEventWindow(year, 'zh');
    return urls
      .map((url) => Number(url.replace(/^.*\/([^/]+)\.json$/, '$1')))
      .sort((a, b) => a - b);
  }

  it('stops the window at YEAR_MAX instead of requesting unshipped years', async () => {
    const years = await requestedYears(YEAR_MAX);

    // The old loop asked for YEAR_MAX + 1 .. YEAR_MAX + YEAR_WINDOW, which no
    // host can answer with JSON; that is what the banner was reporting.
    expect(years).toEqual(
      Array.from({ length: YEAR_WINDOW + 1 }, (_, i) => YEAR_MAX - YEAR_WINDOW + i),
    );
    expect(Math.max(...years)).toBe(YEAR_MAX);
  });

  it('starts the window at YEAR_MIN as well', async () => {
    const years = await requestedYears(YEAR_MIN);

    expect(years[0]).toBe(YEAR_MIN);
    expect(years).toHaveLength(YEAR_WINDOW + 1);
  });
});
