# Regras de Estilo e Componentes (shadcn/ui)

- Estilização: NUNCA use cores hard-coded (ex.: `bg-[#000000]`). SEMPRE use as variáveis de cor do tema (`bg-background`, `text-foreground`, `bg-primary`, etc.).
- SEMPRE use componentes do shadcn/ui quando disponíveis (Button, Input, Card, Badge, Avatar...). Antes de criar um componente novo, verifique se o shadcn já tem um.
- NUNCA crie mais de um componente no mesmo arquivo.
- Use `cn()` de `src/lib/utils.ts` para combinação de classes.
- Validação de formulários com React Hook Form + Zod + componente `Form` do shadcn.
