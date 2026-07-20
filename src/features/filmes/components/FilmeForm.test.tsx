import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { FilmeForm } from './FilmeForm';

describe('FilmeForm', () => {
  it('valida campos obrigatórios', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <FilmeForm onSubmit={vi.fn()} submitLabel="Criar filme" />
      </MemoryRouter>
    );

    await user.click(screen.getByRole('button', { name: /criar filme/i }));

    expect(await screen.findByText('O título é obrigatório.')).toBeInTheDocument();
    expect(screen.getByText('O diretor é obrigatório.')).toBeInTheDocument();
    expect(screen.getByText('O gênero é obrigatório.')).toBeInTheDocument();
  });
});
