export type Filme = {
  id: number;
  titulo: string;
  diretor: string;
  ano: number;
  genero: string;
};

export type FilmeInput = {
  titulo: string;
  diretor: string;
  ano: number;
  genero: string;
};

export type FilmesListResponse = {
  data: Filme[];
  total: number;
  page: number;
  limit: number;
};
