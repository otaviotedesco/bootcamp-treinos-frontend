# Regras de API (Orval)

- SEMPRE chame as rotas da API por meio das funções geradas pelo Orval em `src/app/_lib/api/fetch-generated/index.ts`.
- SEMPRE use o mutator customFetch de `src/app/_lib/api/fetch.ts` (envia cookies de sessão).
- Quando a API mudar, SEMPRE rode `npx orval` para regenerar os tipos.
- Sempre use Context7 para consultar a documentação das bibliotecas antes de usá-las.
- Rotas de autenticação do better-auth (`/api/auth/*`) e `/swagger.json` devem ter `schema: { hide: true }`.
