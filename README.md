# Olho Mágico

MVP de plataforma estilo Glassdoor para imóveis — inquilinos avaliam apartamentos e condomínios no Brasil.

## Stack

- **Next.js 14** (App Router, ISR)
- **Tailwind CSS** + **shadcn/ui**
- **Supabase** (PostgreSQL + PostGIS)
- **Google Places API (New)**

## Setup

1. Copie `.env.example` para `.env.local` e preencha as chaves.
2. No Supabase SQL Editor, execute `supabase/migrations/001_initial_schema.sql`.
3. Ative **Places API (New)** no Google Cloud Console e restrinja a chave por HTTP referrer.
4. Instale dependências e rode o dev server:

```bash
npm install
npm run dev
```

## Estrutura principal

```
src/
├── app/
│   ├── page.tsx                    # Home com barra de busca
│   └── imovel/[place_id]/page.tsx  # Página ISR do imóvel
├── components/search/
│   └── PlacesSearchBar.tsx         # Autocomplete Google Places
├── actions/reviews.ts              # Server Action + comentários de sanitização
└── lib/
    ├── properties/queries.ts       # Queries Supabase (SSR/ISR)
    └── supabase/                   # Clientes server/browser
```

## ISR

A rota `/imovel/[place_id]` usa `export const revalidate = 3600` (1 hora).

## Segurança

A sanitização de texto (CPF, dados pessoais, XSS) deve ser implementada em `src/actions/reviews.ts` antes de persistir avaliações — veja comentários no código.
