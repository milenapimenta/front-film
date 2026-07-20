import { z } from 'zod';

export const filmeSchema = z.object({
  titulo: z.string().trim().min(1, 'O título é obrigatório.'),
  diretor: z.string().trim().min(1, 'O diretor é obrigatório.'),
  genero: z.string().trim().min(1, 'O gênero é obrigatório.'),
  ano: z
    .number({ invalid_type_error: 'O ano é obrigatório.' })
    .int('O ano deve ser um inteiro.')
    .min(1888, 'O ano deve ser maior ou igual a 1888.')
    .max(2100, 'O ano deve ser menor ou igual a 2100.')
});

export type FilmeFormValues = z.infer<typeof filmeSchema>;
