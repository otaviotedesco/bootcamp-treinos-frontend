# Regra geral do projeto FIT.AI (Bootcamp Programação para Dispositivos Móveis)

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS + shadcn/ui para componentes
- better-auth para autenticação (Google)
- Orval para gerar clientes de API tipados
- Vercel AI SDK para o chatbot (`/ai` do backend)
- dayjs para datas
- pnpm como package manager

## Comandos

- pnpm run dev — servidor de desenvolvimento
- npx orval — regenerar funções de API após mudanças no backend

## Estrutura de pastas

- `src/app/` — rotas e layouts (App Router)
- `src/components/ui/` — componentes do shadcn/ui
- `src/app/_lib/` — utilitários internos (auth-client, api/fetch.ts, api/fetch-generated/)
