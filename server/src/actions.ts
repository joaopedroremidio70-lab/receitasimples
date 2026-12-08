// Actions for the Sistema de Receitas Simples.
//
// listRecipes / toggleFavorite serve the app UI. seedRecipes imports João's
// 30 verified recipes (server/src/seedData.ts, parsed verbatim from his
// delivered files) exactly once per slug and downloads each recipe photo
// into ctx.blobs. refreshMonthlyRecipes starts the monthly update: a
// background agent researches 10 new simple dessert/snack recipes with
// quantities verified against two sources and writes them back through
// saveRecipeBatch, which dedupes and stores the photos. importPack100 does
// the same at larger scale: ten themed background tasks research 10 recipes
// each (100 total) into the "pack-100" batch. Source URLs and divergence
// notes are stored on each row as internal provenance only — per João's
// request the app never displays sources or notes in the UI, so
// listRecipes does not return them.

import { defineAction, z, type ActionsModule, type Ctx } from "@hatch/space-sdk";
import { asc, eq } from "drizzle-orm";
import * as schema from "./schema";
import { SEED_RECIPES } from "./seedData";

const ingredientGroup = z.object({
  group: z.string().nullable(),
  items: z.array(z.string().min(1)).min(1),
});

const recipeOut = z.object({
  id: z.number(),
  slug: z.string(),
  name: z.string(),
  category: z.enum(["sobremesa", "lanche"]),
  ingredientGroups: z.array(ingredientGroup),
  ingredientCount: z.number(),
  steps: z.array(z.string()),
  prepTime: z.string(),
  extraTime: z.string(),
  yieldText: z.string(),
  batch: z.string(),
  imageUrl: z.string().nullable(),
  favorite: z.boolean(),
});

const listResponse = z.object({
  recipes: z.array(recipeOut),
  latestBatch: z.string().nullable(),
  total: z.number(),
});

type RecipeRow = typeof schema.recipes.$inferSelect;

function parseJson<T>(raw: string, fallback: T): T {
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

const PACK_BATCH = "pack-100";
const PACK_TARGET = 100;

function batchSortKey(batch: string): string {
  if (batch === "base") return "0000-00";
  if (batch === PACK_BATCH) return "0000-01";
  return batch;
}

async function fetchImageToBlob(
  ctx: Ctx,
  slug: string,
  imageUrl: string,
): Promise<string | null> {
  if (!imageUrl) return null;
  try {
    const res = await fetch(imageUrl, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36",
        Accept: "image/png,image/jpeg,image/gif,image/webp,image/*;q=0.5",
        Referer: "https://www.google.com/",
      },
      signal: AbortSignal.timeout(30000),
    });
    if (!res.ok) return null;
    const contentType = (res.headers.get("content-type") ?? "").split(";")[0]!.trim();
    if (!contentType.startsWith("image/") || contentType === "image/avif") {
      return null;
    }
    const bytes = await res.arrayBuffer();
    if (bytes.byteLength < 4000) return null;
    const key = `recipes/${slug}`;
    await ctx.blobs.put(key, bytes, { contentType });
    return key;
  } catch {
    return null;
  }
}

function currentMonthBatch(): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Sao_Paulo",
    year: "numeric",
    month: "2-digit",
  }).formatToParts(new Date());
  const year = parts.find((p) => p.type === "year")?.value ?? "0000";
  const month = parts.find((p) => p.type === "month")?.value ?? "01";
  return `${year}-${month}`;
}

function normalizeName(name: string): string {
  return name
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

export const Actions = {
  listRecipes: defineAction({
    description:
      "Lists every recipe in the system with full ingredients, steps, times and favorite flags (sources and notes stay server-side only).",
    request: z.object({}),
    response: listResponse,
    handler: async (ctx): Promise<z.infer<typeof listResponse>> => {
      const db = ctx.db<typeof schema>();
      const rows = await db
        .select()
        .from(schema.recipes)
        .orderBy(asc(schema.recipes.name));
      const favs = await db.select().from(schema.favorites);
      const favIds = new Set(favs.map((f) => f.recipeId));

      let latestBatch: string | null = null;
      for (const row of rows) {
        // Only monthly update batches (YYYY-MM) headline the Novidades
        // section; the base collection and the pack-100 expansion do not.
        if (!/^\d{4}-\d{2}$/.test(row.batch)) continue;
        if (!latestBatch || row.batch > latestBatch) latestBatch = row.batch;
      }

      const recipes = await Promise.all(
        rows.map(async (row: RecipeRow) => {
          const groups = parseJson<z.infer<typeof ingredientGroup>[]>(
            row.ingredientGroups,
            [],
          );
          return {
            id: row.id,
            slug: row.slug,
            name: row.name,
            category: row.category,
            ingredientGroups: groups,
            ingredientCount: groups.reduce((n, g) => n + g.items.length, 0),
            steps: parseJson<string[]>(row.steps, []),
            prepTime: row.prepTime,
            extraTime: row.extraTime,
            yieldText: row.yieldText,
            batch: row.batch,
            imageUrl: row.imageBlobKey
              ? await ctx.blobs.getUrl(row.imageBlobKey)
              : null,
            favorite: favIds.has(row.id),
          };
        }),
      );

      recipes.sort((a, b) => {
        const byBatch = batchSortKey(b.batch).localeCompare(batchSortKey(a.batch));
        if (byBatch !== 0) return byBatch;
        return a.name.localeCompare(b.name, "pt-BR");
      });

      return { recipes, latestBatch, total: recipes.length };
    },
  }),

  toggleFavorite: defineAction({
    description: "Marks or unmarks a recipe as favorite, by slug.",
    request: z.object({ slug: z.string().min(1).max(120) }),
    response: z.object({ slug: z.string(), favorite: z.boolean() }),
    handler: async (ctx, args): Promise<{ slug: string; favorite: boolean }> => {
      const db = ctx.db<typeof schema>();
      const found = await db
        .select({ id: schema.recipes.id })
        .from(schema.recipes)
        .where(eq(schema.recipes.slug, args.slug))
        .limit(1);
      const recipe = found[0];
      if (!recipe) throw new Error("Receita não encontrada.");
      const existing = await db
        .select()
        .from(schema.favorites)
        .where(eq(schema.favorites.recipeId, recipe.id))
        .limit(1);
      let favorite: boolean;
      if (existing[0]) {
        await db
          .delete(schema.favorites)
          .where(eq(schema.favorites.recipeId, recipe.id));
        favorite = false;
      } else {
        await db.insert(schema.favorites).values({ recipeId: recipe.id });
        favorite = true;
      }
      ctx.invalidateQueries();
      return { slug: args.slug, favorite };
    },
  }),

  seedRecipes: defineAction({
    description:
      "Imports João's 30 verified recipes and their photos into the system; inserts only slugs that are not already present.",
    request: z.object({}),
    response: z.object({
      inserted: z.number(),
      imagesOk: z.number(),
      imagesFailed: z.number(),
      total: z.number(),
    }),
    handler: async (
      ctx,
    ): Promise<{
      inserted: number;
      imagesOk: number;
      imagesFailed: number;
      total: number;
    }> => {
      const db = ctx.db<typeof schema>();
      const existing = await db
        .select({ slug: schema.recipes.slug })
        .from(schema.recipes);
      const have = new Set(existing.map((r) => r.slug));
      let inserted = 0;
      let imagesOk = 0;
      let imagesFailed = 0;
      for (const r of SEED_RECIPES) {
        if (have.has(r.slug)) continue;
        const key = await fetchImageToBlob(ctx, r.slug, r.imageUrl);
        if (key) imagesOk += 1;
        else imagesFailed += 1;
        await db.insert(schema.recipes).values({
          slug: r.slug,
          name: r.name,
          category: r.category,
          ingredientGroups: JSON.stringify(r.ingredientGroups),
          steps: JSON.stringify(r.steps),
          prepTime: r.prepTime,
          extraTime: r.extraTime,
          yieldText: r.yieldText,
          note: r.note,
          sources: JSON.stringify(r.sources),
          batch: r.batch,
          imageBlobKey: key,
        });
        inserted += 1;
      }
      if (inserted > 0) ctx.invalidateQueries();
      return { inserted, imagesOk, imagesFailed, total: SEED_RECIPES.length };
    },
  }),

  refreshMonthlyRecipes: defineAction({
    description:
      "Starts the monthly update: researches and adds 10 new simple dessert and snack recipes with verified quantities.",
    request: z.object({}),
    response: z.object({
      started: z.boolean(),
      batch: z.string(),
      message: z.string(),
    }),
    handler: async (
      ctx,
    ): Promise<{ started: boolean; batch: string; message: string }> => {
      const db = ctx.db<typeof schema>();
      const batch = currentMonthBatch();
      const rows = await db
        .select({ name: schema.recipes.name, batch: schema.recipes.batch })
        .from(schema.recipes);
      const alreadyThisMonth = rows.filter((r) => r.batch === batch).length;
      if (alreadyThisMonth >= 10) {
        return {
          started: false,
          batch,
          message: `A atualização de ${batch} já tem ${alreadyThisMonth} receitas.`,
        };
      }
      const existingNames = rows.map((r) => r.name).join("; ");
      const message = [
        `Você está atualizando o Sistema de Receitas Simples do João (sobremesas e lanches simples, em português brasileiro).`,
        `Pesquise e selecione exatamente ${10 - alreadyThisMonth} receitas NOVAS, simples, que ainda NÃO estejam no sistema. Receitas que já estão no sistema: ${existingNames}.`,
        `Regras das receitas: só sobremesas e lanches simples; de preferência até 7 ingredientes e preparo ativo até 30 minutos (sem contar forno, geladeira ou congelador); nada de curso, aula ou vídeo — só a receita.`,
        `Para cada receita, confira as quantidades em 2 fontes brasileiras de receitas (TudoGostoso, Panelinha, Receiteria ou sites brasileiros equivalentes), abrindo as páginas. Se as fontes divergirem numa quantidade ou tempo, anote a divergência no campo note e use a medida mais comum. NUNCA invente uma quantidade: se uma fonte não informa algo, escreva isso na nota. Copie as URLs das duas fontes exatamente como aparecem, no campo sources.`,
        `Para cada receita, encontre também UMA foto real do prato pronto usando a busca de imagens (ferramenta image-search do ambiente) e coloque a URL pública da imagem (media_url) no campo imageUrl, junto com o tipo dela em imageMime (image/jpeg, image/png ou image/webp). Escolha uma foto que mostre o prato da receita, não um prato parecido.`,
        `Ao terminar, salve o lote chamando a ação indicada com batch = "${batch}" e o array recipes com os campos: slug (minúsculas, sem acento, com hífens), name, category ("sobremesa" ou "lanche"), ingredientGroups (array de {group: string|null, items: string[]}), steps (array de strings, sem numeração), prepTime (só o tempo de preparo, ex.: "15 min"), extraTime (ex.: "Geladeira: 4 h" ou "Forno: 30 min a 180°C", ou "" se não houver), yieldText (ex.: "8 porções"), note (divergências e adaptações, ou ""), sources (as 2 URLs), imageUrl, imageMime.`,
      ].join("\n");
      const result = await ctx.agent.spawnTask(message, {
        expectsAction: "saveRecipeBatch",
        dedupeKey: `monthly-recipes-${batch}`,
      });
      if (!result.ok) {
        return {
          started: false,
          batch,
          message: `Não consegui iniciar a atualização: ${result.error}`,
        };
      }
      return {
        started: true,
        batch,
        message: `Atualização de ${batch} iniciada: 10 receitas novas a caminho.`,
      };
    },
  }),

  saveRecipeBatch: defineAction({
    description:
      "Saves a researched batch of new recipes for a month, skipping names or slugs already in the system, and stores each photo.",
    request: z.object({
      batch: z
        .string()
        .regex(
          /^(\d{4}-\d{2}|pack-100)$/,
          "batch deve ser YYYY-MM ou pack-100",
        ),
      recipes: z
        .array(
          z.object({
            slug: z.string().min(1).max(120),
            name: z.string().min(1).max(160),
            category: z.enum(["sobremesa", "lanche"]),
            ingredientGroups: z.array(ingredientGroup).min(1).max(12),
            steps: z.array(z.string().min(1)).min(1).max(20),
            prepTime: z.string().min(1).max(120),
            extraTime: z.string().max(200).default(""),
            yieldText: z.string().min(1).max(160),
            note: z.string().max(2000).default(""),
            sources: z.array(z.string().url()).min(1).max(4),
            imageUrl: z.string().url().or(z.literal("")).default(""),
            imageMime: z.string().max(60).default(""),
          }),
        )
        .min(1)
        .max(15),
    }),
    response: z.object({
      inserted: z.number(),
      skipped: z.number(),
      imagesOk: z.number(),
    }),
    handler: async (
      ctx,
      args,
    ): Promise<{ inserted: number; skipped: number; imagesOk: number }> => {
      const db = ctx.db<typeof schema>();
      const existing = await db
        .select({ slug: schema.recipes.slug, name: schema.recipes.name })
        .from(schema.recipes);
      const haveSlugs = new Set(existing.map((r) => r.slug));
      const haveNames = new Set(existing.map((r) => normalizeName(r.name)));
      let inserted = 0;
      let skipped = 0;
      let imagesOk = 0;
      for (const r of args.recipes) {
        if (haveSlugs.has(r.slug) || haveNames.has(normalizeName(r.name))) {
          skipped += 1;
          continue;
        }
        const key = r.imageUrl
          ? await fetchImageToBlob(ctx, r.slug, r.imageUrl)
          : null;
        if (key) imagesOk += 1;
        await db.insert(schema.recipes).values({
          slug: r.slug,
          name: r.name,
          category: r.category,
          ingredientGroups: JSON.stringify(r.ingredientGroups),
          steps: JSON.stringify(r.steps),
          prepTime: r.prepTime,
          extraTime: r.extraTime,
          yieldText: r.yieldText,
          note: r.note,
          sources: JSON.stringify(r.sources),
          batch: args.batch,
          imageBlobKey: key,
        });
        haveSlugs.add(r.slug);
        haveNames.add(normalizeName(r.name));
        inserted += 1;
      }
      if (inserted > 0) ctx.invalidateQueries();
      return { inserted, skipped, imagesOk };
    },
  }),

  importPack100: defineAction({
    description:
      "Starts the one-time expansion that researches and adds 100 new simple dessert and snack recipes from reliable sources.",
    request: z.object({}),
    response: z.object({
      started: z.boolean(),
      tasksStarted: z.number(),
      batch: z.string(),
      message: z.string(),
    }),
    handler: async (
      ctx,
    ): Promise<{
      started: boolean;
      tasksStarted: number;
      batch: string;
      message: string;
    }> => {
      const db = ctx.db<typeof schema>();
      const rows = await db
        .select({ name: schema.recipes.name, batch: schema.recipes.batch })
        .from(schema.recipes);
      const alreadyInPack = rows.filter((r) => r.batch === PACK_BATCH).length;
      const remaining = PACK_TARGET - alreadyInPack;
      if (remaining <= 0) {
        return {
          started: false,
          tasksStarted: 0,
          batch: PACK_BATCH,
          message: `O pacote já tem ${alreadyInPack} receitas.`,
        };
      }
      const themes = [
        "bolos simples de liquidificador e de forma, sem cobertura complicada",
        "mousses, pudins e cremes gelados",
        "docinhos de festa e doces de panela (variações de brigadeiro, beijinho, cajuzinho e similares)",
        "sobremesas geladas, gelatinas e sorvetes caseiros",
        "tortas doces geladas e pavês",
        "biscoitos, cookies e sequilhos caseiros",
        "bolos de fruta e sobremesas com fruta (banana, maçã, abacaxi, morango)",
        "lanches de forno: pizzas caseiras, esfihas, empadas e sanduíches de forno",
        "lanches rápidos de frigideira e airfryer: tapiocas, panquecas, omeletes recheadas e wraps",
        "salgados simples e petiscos: coxinha simples, bolinhos, pastéis assados e pipocas temperadas",
      ];
      const existingNames = rows.map((r) => r.name).join("; ");
      const tasksNeeded = Math.min(
        themes.length,
        Math.ceil(remaining / 10),
      );
      let tasksStarted = 0;
      for (let i = 0; i < tasksNeeded; i += 1) {
        const count = Math.min(10, remaining - i * 10);
        const theme = themes[i]!;
        const message = [
          `Você está ampliando o Sistema de Receitas Simples do João (sobremesas e lanches simples, em português brasileiro).`,
          `Pesquise e selecione exatamente ${count} receitas NOVAS dentro deste tema: ${theme}. Elas ainda NÃO podem estar no sistema. Receitas que já estão no sistema: ${existingNames}. Também não repita receitas de outros temas fora do seu.`,
          `Regras das receitas: só sobremesas e lanches simples; de preferência até 7 ingredientes e preparo ativo até 30 minutos (sem contar forno, geladeira ou congelador); nada de curso, aula ou vídeo — só a receita.`,
          `Para cada receita, confira as quantidades em 2 fontes brasileiras confiáveis de receitas (TudoGostoso, Panelinha, Receiteria ou sites brasileiros equivalentes), abrindo as páginas. Se as fontes divergirem numa quantidade ou tempo, anote a divergência no campo note e use a medida mais comum. NUNCA invente uma quantidade: se uma fonte não informa algo, escreva isso na nota. Copie as URLs das duas fontes exatamente como aparecem, no campo sources.`,
          `Para cada receita, encontre também UMA foto real do prato pronto usando a busca de imagens (ferramenta image-search do ambiente) e coloque a URL pública da imagem (media_url) no campo imageUrl, junto com o tipo dela em imageMime (image/jpeg, image/png ou image/webp). Escolha uma foto que mostre o prato da receita, não um prato parecido.`,
          `Ao terminar, salve o lote chamando a ação indicada UMA vez com batch = "${PACK_BATCH}" e o array recipes com as ${count} receitas, cada uma com os campos: slug (minúsculas, sem acento, com hífens), name, category ("sobremesa" ou "lanche"), ingredientGroups (array de {group: string|null, items: string[]}), steps (array de strings, sem numeração), prepTime (só o tempo de preparo, ex.: "15 min"), extraTime (ex.: "Geladeira: 4 h" ou "Forno: 30 min a 180°C", ou "" se não houver), yieldText (ex.: "8 porções"), note (divergências e adaptações, ou ""), sources (as 2 URLs), imageUrl, imageMime.`,
        ].join("\n");
        const result = await ctx.agent.spawnTask(message, {
          expectsAction: "saveRecipeBatch",
          dedupeKey: `pack100-run-${alreadyInPack}-${i}`,
        });
        if (result.ok) tasksStarted += 1;
      }
      if (tasksStarted === 0) {
        return {
          started: false,
          tasksStarted,
          batch: PACK_BATCH,
          message: "Não consegui iniciar a importação das receitas.",
        };
      }
      ctx.invalidateQueries();
      return {
        started: true,
        tasksStarted,
        batch: PACK_BATCH,
        message: `Importação iniciada: ${tasksStarted} frentes de pesquisa buscando as ${remaining} receitas restantes do pacote de 100.`,
      };
    },
  }),
} satisfies ActionsModule;
