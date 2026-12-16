import { useQuery } from '@tanstack/react-query';
import { apiFetch } from '@/lib/api-client';
import { collectCatalogPages } from '@insula/api-contracts';
import type { PaginatedResponse, CatalogEntry, CatalogEntryVersionResponse } from '@/types/api';

export function useCatalog(type?: string) {
  const params = new URLSearchParams();
  if (type) params.set('type', type);
  params.set('limit', '100');
  return useQuery({
    queryKey: ['catalog', type],
    queryFn: ({ signal }) => collectCatalogPages<CatalogEntry>(cursor => {
      const page = new URLSearchParams(params);
      if (cursor) page.set('cursor', cursor);
      return apiFetch<PaginatedResponse<CatalogEntry>>(`/api/v1/catalog?${page.toString()}`, { signal });
    }),
    staleTime: 300_000,
  });
}

export function useCatalogEntry(id: string | undefined) {
  return useQuery({
    queryKey: ['catalog', id],
    queryFn: () => apiFetch<{ data: CatalogEntry }>(`/api/v1/catalog/${id}`),
    enabled: Boolean(id),
  });
}

export function useCatalogEntryVersions(entryId: string | undefined) {
  return useQuery({
    queryKey: ['catalog', entryId, 'versions'],
    queryFn: () => apiFetch<{ data: CatalogEntryVersionResponse[] }>(`/api/v1/catalog/${entryId}/versions`),
    enabled: Boolean(entryId),
    staleTime: 300_000,
  });
}
