import { describe, expect, it } from 'vitest';
import { collectCatalogPages } from './catalog-pages.js';

describe('collectCatalogPages', () => {
  it('collects 304 entries across four pages', async () => {
    const items = Array.from({ length: 304 }, (_, i) => ({ id: String(i) }));
    const offsets: number[] = [];
    const result = await collectCatalogPages(async cursor => {
      const offset = Number(cursor ?? 0);
      offsets.push(offset);
      const data = items.slice(offset, offset + 100);
      const next = offset + data.length;
      return { data, pagination: {
        total_count: items.length, page_size: data.length,
        has_more: next < items.length, cursor: next < items.length ? String(next) : null,
      }};
    });
    expect(offsets).toEqual([0, 100, 200, 300]);
    expect(result.data).toEqual(items);
    expect(result.pagination.has_more).toBe(false);
  });

  it('rejects repeated or missing cursors', async () => {
    await expect(collectCatalogPages(async () => ({
      data: [{ id: 'one' }],
      pagination: { total_count: 2, page_size: 1, has_more: true, cursor: 'repeat' },
    }))).rejects.toThrow('Invalid catalog pagination cursor');
    await expect(collectCatalogPages(async () => ({
      data: [{ id: 'one' }],
      pagination: { total_count: 2, page_size: 1, has_more: true, cursor: null },
    }))).rejects.toThrow('Invalid catalog pagination cursor');
  });
});
