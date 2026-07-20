import { createBrowserRouter, Navigate } from 'react-router-dom';
import { FilmesPage } from '../features/filmes/pages/FilmesPage';
import { FilmeFormPage } from '../features/filmes/pages/FilmeFormPage';
import { FilmeDetalhesPage } from '../features/filmes/pages/FilmeDetalhesPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/filmes" replace />
  },
  {
    path: '/filmes',
    element: <FilmesPage />
  },
  {
    path: '/filmes/novo',
    element: <FilmeFormPage />
  },
  {
    path: '/filmes/:id',
    element: <FilmeDetalhesPage />
  },
  {
    path: '/filmes/:id/editar',
    element: <FilmeFormPage />
  }
]);
