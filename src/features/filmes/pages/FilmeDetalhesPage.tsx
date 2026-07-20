import { Link, useParams } from 'react-router-dom';
import { useFilmeQuery } from '../filmesQueries';

export function FilmeDetalhesPage() {
  const { id } = useParams();
  const filmeId = Number(id);
  const { data, isLoading, isError, error } = useFilmeQuery(filmeId);

  if (isLoading) {
    return (
      <div className="page-shell">
        <div className="panel loading-state" aria-live="polite">
          <div className="skeleton-line wide" />
          <div className="skeleton-line" />
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="page-shell">
        <div className="error-banner" role="alert">
          {(error as Error).message}
        </div>
        <Link className="button secondary" to="/filmes">
          Voltar para o catálogo
        </Link>
      </div>
    );
  }

  if (!data) {
    return null;
  }

  return (
    <div className="page-shell">
      <div className="panel detail-card">
        <div className="detail-header">
          <div>
            <p className="eyebrow">Detalhes</p>
            <h1>{data.titulo}</h1>
            <p className="hero-copy">Informações completas do registro selecionado.</p>
          </div>
          <div className="actions-row">
            <Link className="button secondary" to={`/filmes/${data.id}/editar`}>
              Editar
            </Link>
            <Link className="button secondary" to="/filmes">
              Voltar
            </Link>
          </div>
        </div>
        <dl className="detail-list">
          <div>
            <dt>Diretor</dt>
            <dd>{data.diretor}</dd>
          </div>
          <div>
            <dt>Ano</dt>
            <dd>{data.ano}</dd>
          </div>
          <div>
            <dt>Gênero</dt>
            <dd>{data.genero}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
