'use client';

import { useMutation, type UseMutationOptions } from '@tanstack/react-query';
import { api } from '@/lib/api/client';

type Method = 'post' | 'put' | 'patch' | 'delete';
type Variables = { path: string; body?: unknown };

export function useApiMutation<TData = unknown, TError = Error>(
  method: Method = 'post',
  options?: Omit<UseMutationOptions<TData, TError, Variables>, 'mutationFn'>,
) {
  return useMutation({
    mutationFn: ({ path, body }) => method === 'delete'
      ? api.delete<TData>(path)
      : api[method]<TData>(path, body),
    ...options,
  });
}
