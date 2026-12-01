# STATUS.md — FIT.AI (bootcamp-treinos-frontend)

Atualizado em 01/12/2026.

## Estado

Todas as telas do roteiro estão implementadas, fiéis ao Figma (cópia do aluno: `https://www.figma.com/design/UZiq8cqLfOMPvLTSKl7efa/FIT.AI--Alunos-`) e integradas com a API. `tsc`, `eslint` e `pnpm build` passam sem erros.

## Checklist do roteiro (seção 21)

- [ ] Login Google funciona — **código pronto**, falta preencher `GOOGLE_CLIENT_ID`/`GOOGLE_CLIENT_SECRET` na API e `NEXT_PUBLIC_GOOGLE_OAUTH_ENABLED=true` no front. Enquanto isso, a tela de login mostra cadastro/login por e-mail (fallback).
- [x] Usuário sem sessão é redirecionado para `/auth` (validado no navegador).
- [x] Home exibe nome, treino do dia, streak e consistência.
- [x] Quadradinhos: borda = nada; azul-claro = iniciado; azul = concluído; borda azul = hoje.
- [x] Iniciar → concluir treino com `revalidatePath` (validado no navegador).
- [x] Calendário da bottom nav leva ao plano ativo.
- [x] `/stats` com heatmap de 3 meses (estilo GitHub), streak, treinos feitos, taxa de conclusão (%) e tempo total.
- [x] `/profile` com dados de treino e "Sair da conta" (signOut no cliente).
- [x] Chat abre pelo botão central e pelo `?` dos exercícios, com pergunta automática.
- [ ] Chat salva dados e cria plano — **falta `OPENAI_API_KEY`** no `.env` da API (a chamada chega autenticada; a API responde "OpenAI API key is missing").
- [x] Onboarding redireciona quem não tem dados/plano, em todas as páginas (`requireOnboardedUser`).
- [x] Sem cores hard-coded (tokens em `globals.css`), componentes shadcn, sem `any`, sem comentários.
- [x] `pnpm build` sem erros.

## Principais correções desta etapa

- `customFetch` agora devolve `{ data, status, headers }` (formato esperado pelo Orval) e repassa o cookie da sessão quando roda no servidor.
- Sessão no servidor (`getSession`) repassa os cookies para o better-auth.
- Guards reutilizáveis: `requireSession`, `requireOnboardedUser`, `getOnboardingStatus` em `src/app/_lib/`.
- `cn` voltou a usar `clsx` + `tailwind-merge` (o pacote `cn` não mesclava classes do Tailwind).
- `globals.css` não era importado no layout; agora é, com fontes Inter Tight e Anton.
- `cacheComponents` removido do `next.config.ts` (páginas viraram server components assíncronos, como no roteiro); `remotePatterns` para `*.ufs.sh`.
- API: `prompt: "select_account"` no provider Google.

## Ambiente local (atenção)

- As portas 3000 e 5433 pertencem a outro projeto (`app-esplanada`), que fica como está. O FIT.AI roda de forma permanente no front **3001**, banco **5434** e API **8080**. Detalhes e passo a passo no `README.md`.
- `bootcamp-treinos-api/scripts/seed-test-user.ts <email>` cria dados de treino e um plano de 7 dias para um usuário existente (útil enquanto o chat não tem chave de IA).

## Pendências

| Prioridade | Pendência |
|---|---|
| Alta | Credenciais Google OAuth na API e flag no front |
| Alta | `OPENAI_API_KEY` (ou trocar para Gemini) na API |
| Média | Commits por etapa (Conventional Commits) no front e na API — aguardando autorização |
