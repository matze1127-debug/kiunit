/** Fetch all catalog pages without an artificial application-count cap.
 * The API still bounds each request. Reject broken or cyclic cursors instead
 * of looping indefinitely or silently showing an incomplete catalog.
 */
export interface CatalogPage<T> {
  readonly data: readonly T[];
  readonly pagination: {
    readonly total_count: number;
    readonly cursor: string | null;
    readonly has_more: boolean;
    readonly page_size: number;
  };
}

export async function collectCatalogPages<T extends { readonly id: string }>(
  fetchPage: (cursor: string | null) => Promise<CatalogPage<T>>,
): Promise<CatalogPage<T>> {
  const entries = new Map<string, T>();
  const seen = new Set<string>();
  let cursor: string | null = null;
  let total = 0;
  do {
    const page = await fetchPage(cursor);
    if (cursor === null) total = page.pagination.total_count;
    for (const entry of page.data) entries.set(entry.id, entry);
    if (!page.pagination.has_more) break;
    const next = page.pagination.cursor;
    if (!next || seen.has(next) || page.data.length === 0) {
      throw new Error('Invalid catalog pagination cursor');
    }
    seen.add(next);
    cursor = next;
  } while (true);
  return {
    data: [...entries.values()],
    pagination: { total_count: total, cursor: null, has_more: false, page_size: entries.size },
  };
}
