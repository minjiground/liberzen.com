// @vitest-environment node
import { beforeEach, describe, expect, it, vi } from 'vitest';
import handler, { toMonths } from './functions/collection.mjs';

const call = (year) => handler(new Request(`https://x/api/collection/${year}`), { params: { year } });

const record = (id, month, imgs) => ({
  id,
  fields: {
    month,
    img: imgs.map((n) => ({
      id: `att${n}`,
      filename: `${n}.jpg`,
      url: `https://full/${n}`,
      thumbnails: { large: { url: `https://thumb/${n}` } },
    })),
  },
});

const airtableReply = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

describe('collection function', () => {
  beforeEach(() => {
    process.env.AIRTABLE_TOKEN = 'test-token';
  });

  it('rejects invalid years without calling Airtable', async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    const res = await call('20x5');
    expect(res.status).toBe(400);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('returns 500 when the token is missing', async () => {
    delete process.env.AIRTABLE_TOKEN;
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const res = await call('2025');
    expect(res.status).toBe(500);
  });

  it('sends the token server-side, follows pagination and sorts months', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(airtableReply({ records: [record('r2', 2, ['b'])], offset: 'next' }))
      .mockResolvedValueOnce(airtableReply({ records: [record('r1', '1', ['a'])] }));
    vi.stubGlobal('fetch', fetchMock);

    const res = await call('2025');
    expect(res.status).toBe(200);
    expect(res.headers.get('Netlify-CDN-Cache-Control')).toContain('max-age=1800');

    const body = await res.json();
    expect(body.months.map((m) => m.month)).toEqual([1, 2]);
    expect(body.months[0].images[0]).toEqual({
      id: 'atta',
      name: 'a.jpg',
      url: 'https://full/a',
      thumb: 'https://thumb/a',
    });

    expect(fetchMock).toHaveBeenCalledTimes(2);
    const [firstUrl, firstInit] = fetchMock.mock.calls[0];
    expect(String(firstUrl)).toMatch(/\/v0\/app\w+\/2025$/);
    expect(firstInit.headers.Authorization).toBe('Bearer test-token');
    expect(String(fetchMock.mock.calls[1][0])).toContain('offset=next');
  });

  it('maps a missing Airtable table to 404', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(airtableReply({ error: 'NOT_FOUND' }, 404)));
    const res = await call('2030');
    expect(res.status).toBe(404);
  });

  it('returns 502 on Airtable failures', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(airtableReply({}, 500)));
    const res = await call('2025');
    expect(res.status).toBe(502);
  });

  it('skips records without images', () => {
    expect(toMonths([{ id: 'x', fields: { month: 3 } }])).toEqual([]);
  });
});
