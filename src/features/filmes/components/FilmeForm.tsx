import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { filmeSchema, type FilmeFormValues } from '../schemas';
import type { Filme, FilmeInput } from '../types';

interface FilmeFormProps {
  initialValues?: Filme;
  isEditing?: boolean;
  onSubmit: (payload: FilmeInput) => void;
  isPending?: boolean;
  submitLabel: string;
  errorMessage?: string;
}

export function FilmeForm({
  initialValues,
  isEditing = false,
  onSubmit,
  isPending = false,
  submitLabel,
  errorMessage
}: FilmeFormProps) {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<FilmeFormValues>({
    resolver: zodResolver(filmeSchema),
    defaultValues: initialValues
      ? {
          titulo: initialValues.titulo,
          diretor: initialValues.diretor,
          genero: initialValues.genero,
          ano: initialValues.ano
        }
      : undefined
  });

  useEffect(() => {
    if (initialValues) {
      reset({
        titulo: initialValues.titulo,
        diretor: initialValues.diretor,
        genero: initialValues.genero,
        ano: initialValues.ano
      });
    }
  }, [initialValues, reset]);

  return (
    <form className="panel form-panel" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="form-grid">
        <label className="field">
          <span>Título</span>
          <input
            aria-invalid={Boolean(errors.titulo)}
            autoComplete="off"
            disabled={isPending}
            placeholder="Ex.: Cidade de Deus"
            {...register('titulo')}
          />
          {errors.titulo ? <small className="error-text">{errors.titulo.message}</small> : null}
        </label>

        <label className="field">
          <span>Diretor</span>
          <input
            aria-invalid={Boolean(errors.diretor)}
            autoComplete="off"
            disabled={isPending}
            placeholder="Ex.: Fernando Meirelles"
            {...register('diretor')}
          />
          {errors.diretor ? <small className="error-text">{errors.diretor.message}</small> : null}
        </label>

        <label className="field">
          <span>Ano</span>
          <input
            type="number"
            aria-invalid={Boolean(errors.ano)}
            disabled={isPending}
            placeholder="Ex.: 2002"
            {...register('ano', { valueAsNumber: true })}
          />
          {errors.ano ? <small className="error-text">{errors.ano.message}</small> : null}
        </label>

        <label className="field">
          <span>Gênero</span>
          <input
            aria-invalid={Boolean(errors.genero)}
            autoComplete="off"
            disabled={isPending}
            placeholder="Ex.: Drama"
            {...register('genero')}
          />
          {errors.genero ? <small className="error-text">{errors.genero.message}</small> : null}
        </label>
      </div>

      {errorMessage ? (
        <p className="error-banner" role="alert">
          {errorMessage}
        </p>
      ) : null}

      <div className="actions-row">
        <button type="button" className="button secondary" disabled={isPending} onClick={() => navigate(-1)}>
          Cancelar
        </button>
        <button type="submit" className="button primary" disabled={isPending}>
          {isPending ? 'Enviando...' : submitLabel}
        </button>
      </div>

      {isEditing ? <p className="hint">O envio substitui o filme inteiro conforme a API.</p> : null}
    </form>
  );
}
