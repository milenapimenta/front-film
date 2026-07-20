import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { FilmeList } from './FilmeList';

describe('FilmeList', () => {
  it('renderiza a lista com filmes', () => {
    render(
      <MemoryRouter>
        <FilmeList
          filmes={[{ id: 1, titulo: 'Interestelar', diretor: 'Christopher Nolan', ano: 2014, genero: 'Sci-Fi' }]}
          onDelete={vi.fn()}
          page={1}
          total={1}
          limit={10}
          onPageChange={vi.fn()}
          onLimitChange={vi.fn()}
        />
      </MemoryRouter>
    );

    expect(screen.getByText('Interestelar')).toBeInTheDocument();
    expect(screen.getByText('Christopher Nolan')).toBeInTheDocument();
  });

  it('altera o tamanho da página e o estado de paginação', async () => {
    const onLimitChange = vi.fn();
    render(
      <MemoryRouter>
        <FilmeList
          filmes={[]}
          onDelete={vi.fn()}
          page={1}
          total={20}
          limit={10}
          onPageChange={vi.fn()}
          onLimitChange={onLimitChange}
        />
      </MemoryRouter>
    );

    await userEvent.selectOptions(screen.getByLabelText(/itens por página/i), '20');

    await waitFor(() => expect(onLimitChange).toHaveBeenCalledWith(20));
  });
});
