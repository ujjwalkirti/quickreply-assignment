import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiFetch } from '@/lib/api';
import type { Paper, PaperFilters } from '@/types';

function buildQueryString(filters: PaperFilters): string {
  const params = new URLSearchParams();
  if (filters.stages.length) params.set('stages', filters.stages.join(','));
  if (filters.domains.length) params.set('domains', filters.domains.join(','));
  if (filters.impacts.length) params.set('impacts', filters.impacts.join(','));
  if (filters.dateRange !== 'all') params.set('dateRange', filters.dateRange);
  const qs = params.toString();
  return qs ? `?${qs}` : '';
}

export function usePapers(filters: PaperFilters) {
  return useQuery({
    queryKey: ['papers', filters],
    queryFn: () => apiFetch<Paper[]>(`/papers${buildQueryString(filters)}`),
  });
}

type PaperInput = Omit<Paper, 'id' | 'createdAt' | 'updatedAt'> & { dateAdded?: string | Date };

function invalidateAll(qc: ReturnType<typeof useQueryClient>) {
  qc.invalidateQueries({ queryKey: ['papers'] });
  qc.invalidateQueries({ queryKey: ['analytics'] });
}

export function useCreatePaper() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: PaperInput) =>
      apiFetch<Paper>('/papers', { method: 'POST', body: JSON.stringify(input) }),
    onSuccess: () => invalidateAll(qc),
  });
}

export function useUpdatePaper() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: Partial<PaperInput> }) =>
      apiFetch<Paper>(`/papers/${id}`, { method: 'PATCH', body: JSON.stringify(input) }),
    onSuccess: () => invalidateAll(qc),
  });
}

export function useDeletePaper() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => apiFetch<void>(`/papers/${id}`, { method: 'DELETE' }),
    onSuccess: () => invalidateAll(qc),
  });
}
