import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDeleteFilmeMutation, useFilmesQuery, useHealthQuery } from '../filmesQueries';
import { FilmeList } from '../components/FilmeList';

export function FilmesPage() {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const { data: healthData } = useHealthQuery();
  const { data, isLoading, isError, error } = useFilmesQuery(page, limit);
  const deleteMutation = useDeleteFilmeMutation();
  const totalFilmes = data?.total ?? 0;

  const handleDelete = (id: number) => {
    if (window.confirm('Deseja realmente excluir este filme?')) {
      deleteMutation.mutate(id);
    }
  };

  return (
    <div className="page-shell">
      <header className="hero">
        <div>
          <p className="eyebrow">Catálogo de filmes</p>
          <h1>Gerencie filmes sem perder contexto.</h1>
          <p className="hero-copy">
            Consulte, cadastre, edite e remova registros com busca local, paginação e detalhes rápidos.
          </p>
        </div>
        <div className="hero-actions">
          <Link className="button primary" to="/filmes/novo">
            Cadastrar filme
          </Link>
          <div className="status-grid" aria-live="polite">
            <div className="status-pill">
              <span>Total</span>
              <strong>{totalFilmes}</strong>
            </div>
            <div className="status-pill">
              <span>API</span>
              <strong>{healthData ? healthData.mensagem : 'Verificando...'}</strong>
            </div>
          </div>
        </div>
      </header>

      {isError ? (
        <div className="error-banner" role="alert">
          {(error as Error).message}
        </div>
      ) : null}

      {deleteMutation.isError ? (
        <div className="error-banner" role="alert">
          {(deleteMutation.error as Error).message}
        </div>
      ) : null}

      {isLoading ? (
        <div className="panel loading-state" aria-live="polite">
          <div className="skeleton-line wide" />
          <div className="skeleton-line" />
          <div className="skeleton-table" />
        </div>
      ) : null}

      {!isLoading && data && data.data.length === 0 ? (
        <div className="panel empty-state">
          <h2>Nenhum filme cadastrado ainda</h2>
          <p>Crie o primeiro registro para começar a gerenciar seu catálogo.</p>
          <Link className="button primary" to="/filmes/novo">
            Cadastrar filme
          </Link>
        </div>
      ) : null}

      {!isLoading && data && data.data.length > 0 ? (
        <FilmeList
          filmes={data.data}
          onDelete={handleDelete}
          isDeleting={deleteMutation.isPending}
          deletingId={deleteMutation.variables}
          page={data.page}
          total={data.total}
          limit={data.limit}
          onPageChange={setPage}
          onLimitChange={(nextLimit) => {
            setLimit(nextLimit);
            setPage(1);
          }}
        />
      ) : null}
    </div>
  );
}
