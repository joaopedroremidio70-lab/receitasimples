# Sistema de Receitas Simples

Web app de receitas simples — só sobremesas e lanches, com quantidades conferidas, busca por nome ou ingrediente, filtro por categoria e favoritas. Sem curso, sem aula: escolhe uma e faz hoje.

Repositório: https://github.com/joaopedroremidio70-lab/receitasimples.git

## O que tem no app

- Catálogo de receitas com foto real de cada prato
- Busca por nome ou ingrediente
- Filtros: Todas · Sobremesas · Lanches · Favoritas
- Página de cada receita com ingredientes, modo de preparo, tempos e rendimento
- Favoritar receitas (coração no card)
- Seção de novidades com o lote mais recente
- Atualização mensal: +10 receitas novas todo mês

## Estrutura

```
client/          Interface React (busca, filtros, cards, detalhe da receita)
  src/App.tsx    Tela principal e detalhe da receita
  src/api.ts     Cliente tipado das ações do servidor
server/          Ações do servidor e banco de dados
  src/actions.ts Ações: listar receitas, favoritar, importar e atualizar
  src/schema.ts  Tabelas: recipes e favorites
  src/seedData.ts Coleção inicial de receitas verificadas
drizzle/         Migrações SQL do banco
space.json       Metadados do app na plataforma Muse
```

## Como rodar

Pré-requisito: [Bun](https://bun.sh).

```bash
bun install
bun run typecheck   # confere os tipos do client e do server
bun run build       # gera o client (client/dist) e o server (server/dist)
```

O app roda na plataforma Muse (runtime TypeScript com ações tipadas e banco próprio); este repositório guarda o código-fonte completo do sistema.

## Dados

As receitas vivem no banco do app (`ctx.db`) e as fotos em armazenamento próprio — por isso `app.db`, `blobs/`, `node_modules/` e as pastas de build ficam fora do Git (ver `.gitignore`). O código nunca sobrescreve receitas já salvas: importações inserem só slugs novos e a atualização mensal só adiciona receitas novas.
