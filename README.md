# Delicatensse Soares

Site do restaurante e delicatessen Delicatensse Soares.

## Desenvolvimento

Requer [Bun](https://bun.sh).

```
bun install
bun run dev
```

## Deploy na Vercel

O projeto gera a saída de build no formato da Vercel.

1. Conecte o repositório na Vercel.
2. Use as configurações detectadas automaticamente ou defina:
   - **Build Command:** `bun run build`
   - **Install Command:** `bun install`
   - **Output Directory:** `.vercel/output`
   - **Framework Preset:** Other
3. Faça o deploy.

A pasta `.vercel/output` é gerada automaticamente pelo Nitro (preset `vercel`) e não deve ser commitada.

## Tecnologias

- TanStack Start
- TypeScript
- React
- Tailwind CSS
