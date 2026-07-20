import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { createFilme, deleteFilme, getFilmeById, getFilmes, getHealth, updateFilme } from './filmesApi';
import type { FilmeInput } from './types';

export const filmesKeys = {
  all: ['filmes'] as const,
  list: (page: number, limit: number) => ['filmes', 'list', page, limit] as const,
  detail: (id: number) => ['filmes', 'detail', id] as const,
  health: ['health'] as const
};

export function useHealthQuery() {
  return useQuery({
    queryKey: filmesKeys.health,
    queryFn: getHealth,
    retry: false
  });
}

export function useFilmesQuery(page: number, limit: number) {
  return useQuery({
    queryKey: filmesKeys.list(page, limit),
    queryFn: () => getFilmes(page, limit)
  });
}

export function useFilmeQuery(id: number) {
  return useQuery({
    queryKey: filmesKeys.detail(id),
    queryFn: () => getFilmeById(id),
    enabled: Number.isFinite(id)
  });
}

export function useCreateFilmeMutation() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (payload: FilmeInput) => createFilme(payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: filmesKeys.all });
      navigate('/filmes');
    }
  });
}

export function useUpdateFilmeMutation() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: FilmeInput }) => updateFilme(id, payload),
    onSuccess: async (_, variables) => {
      await queryClient.invalidateQueries({ queryKey: filmesKeys.all });
      await queryClient.invalidateQueries({ queryKey: filmesKeys.detail(variables.id) });
      navigate(`/filmes/${variables.id}`);
    }
  });
}

export function useDeleteFilmeMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => deleteFilme(id),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: filmesKeys.all });
    }
  });
}
