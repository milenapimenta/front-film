import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { FilmeForm } from '../components/FilmeForm';
import { useCreateFilmeMutation, useFilmeQuery, useUpdateFilmeMutation } from '../filmesQueries';
import type { FilmeInput } from '../types';

export function FilmeFormPage() {
  const { id } = useParams();
  const isEditing = Boolean(id);
  const filmeId = Number(id);
  const { data: filme, isLoading, isError, error } = useFilmeQuery(filmeId);
  const createMutation = useCreateFilmeMutation();
  const updateMutation = useUpdateFilmeMutation();

  const formError = useMemo(() => {
    if (createMutation.isError) {
      return (createMutation.error as Error).message;
    }
    if (updateMutation.isError) {
      return (updateMutation.error as Error).message;
    }
    return undefined;
  }, [createMutation.error, createMutation.isError, updateMutation.error, updateMutation.isError]);

  const handleSubmit = (payload: FilmeInput) => {
    if (isEditing) {
      updateMutation.mutate({ id: filmeId, payload });
      return;
    }
    createMutation.mutate(payload);
  };

  if (isEditing && isLoading) {
    return (
      <div className="page-shell">
        <div className="panel loading-state" aria-live="polite">
          <div className="skeleton-line wide" />
          <div className="skeleton-line" />
        </div>
      </div>
    );
  }

  if (isEditing && isError) {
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

  return (
    <div className="page-shell">
      <div className="page-heading">
        <div>
          <p className="eyebrow">{isEditing ? 'Edição' : 'Novo registro'}</p>
          <h1>{isEditing ? 'Editar filme' : 'Cadastrar filme'}</h1>
          <p className="hero-copy">Preencha os dados principais do filme para salvar na API.</p>
        </div>
        <Link className="button secondary" to="/filmes">
          Voltar
        </Link>
      </div>
      <FilmeForm
        initialValues={filme}
        isEditing={isEditing}
        onSubmit={handleSubmit}
        isPending={createMutation.isPending || updateMutation.isPending}
        submitLabel={isEditing ? 'Salvar alterações' : 'Criar filme'}
        errorMessage={formError}
      />
    </div>
  );
}
