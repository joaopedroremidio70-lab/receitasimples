# Sistema de Receitas Simples

Aplicação web de receitas simples, com foco em sobremesas e lanches.

## Funcionalidades

- Catálogo inicial com 30 receitas.
- Busca por nome ou ingrediente.
- Filtros por todas, sobremesas, lanches e favoritas.
- Página de detalhes com ingredientes, modo de preparo, tempo e rendimento.
- Favoritos salvos no navegador do usuário.
- Destaque para as receitas do lote mais recente incluído no catálogo.

## Tecnologias

- React
- Vite
- Tailwind CSS
- Lucide Icons

## Desenvolvimento local

Requisitos: Node.js 20 ou superior.

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Deploy na Vercel

O projeto usa Vite. A configuração de build está em `vite.config.ts` e `vercel.json`.

- Build command: `npm run build`
- Output directory: `dist`

## Observação sobre os dados

Esta versão independente da Vercel utiliza o catálogo inicial incluído no repositório. Os favoritos ficam salvos localmente no navegador. A antiga integração com o runtime Hatch, banco gerenciado, armazenamento de imagens e tarefas automáticas foi desacoplada para permitir o build standalone; atualizações mensais automáticas e sincronização de favoritos entre dispositivos exigem um backend persistente e uma integração de agendamento.
