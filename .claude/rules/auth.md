# Regras de Autenticação

- A verificação de autenticação NÃO é feita no middleware do Next.js. Faça a verificação (session via `authClient.getSession`) dentro do server component que precisa dela.
- Usar server components quando possível; transformar em client components apenas os que precisam de interatividade.
