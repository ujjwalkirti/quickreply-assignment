import { useQuery } from '@tanstack/react-query';
import { apiFetch } from '@/lib/api';
import type { Analytics } from '@/types';

export function useAnalytics() {
  return useQuery({
    queryKey: ['analytics'],
    queryFn: () => apiFetch<Analytics>('/papers/analytics'),
  });
}
