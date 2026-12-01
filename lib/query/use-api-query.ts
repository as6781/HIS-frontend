'use client';

import { useQuery, type UseQueryOptions } from '@tanstack/react-query';
import { api } from '@/lib/api/client';

export function useApiQuery<TData>(
  queryKey: readonly unknown[],
  path: string,
  options?: Omit<UseQueryOptions<TData>, 'queryKey' | 'queryFn'>,
) {
  return useQuery({ queryKey, queryFn: () => api.get<TData>(path), ...options });
}
