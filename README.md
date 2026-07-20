# front-film

Aplicação React + TypeScript para consumir uma API REST de filmes.

## Tecnologias
- React
- TypeScript
- Vite
- React Router
- TanStack Query
- React Hook Form + Zod
- Vitest + Testing Library

## Variáveis de ambiente
Copie o arquivo [.env.example](.env.example) para `.env` e ajuste a URL da API:

```env
VITE_API_BASE_URL=http://localhost:3000
```

## Execução local
```bash
npm install
npm run dev
```

A aplicação ficará disponível em http://localhost:5173 e espera a API em http://localhost:3000 com CORS habilitado para http://localhost:5173.

## Testes
```bash
npm run test
```

## Build
```bash
npm run build
```
