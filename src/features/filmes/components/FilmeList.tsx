import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Filme } from '../types';

interface FilmeListProps {
  filmes: Filme[];
  onDelete: (id: number) => void;
  isDeleting?: boolean;
  deletingId?: number;
  page: number;
  total: number;
  limit: number;
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void;
}

export function FilmeList({
  filmes,
  onDelete,
  isDeleting = false,
  deletingId,
  page,
  total,
  limit,
  onPageChange,
  onLimitChange
}: FilmeListProps) {
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) {
      return filmes;
    }
    return filmes.filter((filme) =>
      [filme.titulo, filme.diretor, filme.genero].some((value) => value.toLowerCase().includes(term))
    );
  }, [filmes, search]);

  const pageCount = Math.max(1, Math.ceil(total / limit));

  return (
    <section className="panel">
      <div className="list-header">
        <div>
          <h2>Catálogo</h2>
          <p>Busque nos itens carregados, ajuste a paginação e acesse as ações de cada filme.</p>
        </div>
        <label className="search-field">
          <span className="sr-only">Buscar filmes</span>
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Buscar por título, diretor ou gênero"
            type="search"
          />
        </label>
      </div>

      <div className="toolbar">
        <div className="page-size-selector">
          <label htmlFor="page-size">Itens por página</label>
          <select
            id="page-size"
            value={limit}
            onChange={(event) => onLimitChange(Number(event.target.value))}
          >
            <option value="10">10</option>
            <option value="20">20</option>
            <option value="50">50</option>
            <option value="100">100</option>
          </select>
        </div>
        <p className="results-summary">
          Página {page} de {pageCount} · {total} filmes
        </p>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Título</th>
              <th>Diretor</th>
              <th>Ano</th>
              <th>Gênero</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={5}>
                  <p className="empty-state">Nenhum filme encontrado para a busca atual.</p>
                </td>
              </tr>
            ) : (
              filtered.map((filme) => (
                <tr key={filme.id}>
                  <td data-label="Título" className="title-cell">
                    {filme.titulo}
                  </td>
                  <td data-label="Diretor">{filme.diretor}</td>
                  <td data-label="Ano">{filme.ano}</td>
                  <td data-label="Gênero">
                    <span className="genre-tag">{filme.genero}</span>
                  </td>
                  <td data-label="Ações">
                    <div className="action-group">
                      <Link className="button secondary small" to={`/filmes/${filme.id}`}>
                        Detalhes
                      </Link>
                      <Link className="button secondary small" to={`/filmes/${filme.id}/editar`}>
                        Editar
                      </Link>
                      <button
                        className="button danger small"
                        disabled={isDeleting}
                        onClick={() => onDelete(filme.id)}
                      >
                        {isDeleting && deletingId === filme.id ? 'Excluindo...' : 'Excluir'}
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="pagination">
        <button className="button secondary" disabled={page <= 1} onClick={() => onPageChange(page - 1)}>
          Anterior
        </button>
        <span>
          {page} / {pageCount}
        </span>
        <button
          className="button secondary"
          disabled={page >= pageCount}
          onClick={() => onPageChange(page + 1)}
        >
          Próximo
        </button>
      </div>
    </section>
  );
}
