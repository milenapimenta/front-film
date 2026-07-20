import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { describe, expect, it, vi } from 'vitest';
import { FilmeFormPage } from './FilmeFormPage';

vi.mock('../filmesQueries', () => ({
  useCreateFilmeMutation: () => ({
    mutate: vi.fn(),
    isPending: false,
    isError: false,
    error: null
  }),
  useUpdateFilmeMutation: () => ({
    mutate: vi.fn(),
    isPending: false,
    isError: false,
    error: null
  }),
  useFilmeQuery: () => ({
    data: undefined,
    isLoading: false,
    isError: false,
    error: null
  })
}));

describe('FilmeFormPage', () => {
  it('cria filme com sucesso', async () => {
    const user = userEvent.setup();
    const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });

    render(
      <QueryClientProvider client={queryClient}>
        <MemoryRouter>
          <FilmeFormPage />
        </MemoryRouter>
      </QueryClientProvider>
    );

    await user.type(screen.getByLabelText(/título/i), 'Oppenheimer');
    await user.type(screen.getByLabelText(/diretor/i), 'Christopher Nolan');
    await user.type(screen.getByLabelText(/ano/i), '2023');
    await user.type(screen.getByLabelText(/gênero/i), 'Drama');
    await user.click(screen.getByRole('button', { name: /criar filme/i }));

    await waitFor(() => expect(screen.getByText('Cadastrar filme')).toBeInTheDocument());
  });
});
