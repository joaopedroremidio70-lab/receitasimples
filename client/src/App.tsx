import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { SafeAreaTopScrim } from "@hatch/space-sdk/client";
import {
ArrowLeft,
Cake,
Clock,
ExternalLink,
Heart,
Sandwich,
Search,
Sparkles,
Users,
UtensilsCrossed,
} from "lucide-react";
import { api, type ApiResponse } from "./api";

type Recipe = ApiResponse<typeof api, "listRecipes">["recipes"][number];
type CategoryFilter = "todas" | "sobremesa" | "lanche" | "favoritas";

const MONTHS = [
  "janeiro", "fevereiro", "março", "abril", "maio", "junho",
  "julho", "agosto", "setembro", "outubro", "novembro", "dezembro",
];

function batchLabel(batch: string): string {
  if (batch === "base") return "Coleção inicial";
  if (batch === "pack-100") return "Coleção ampliada";
  const [year, month] = batch.split("-");
  const m = MONTHS[Number(month) - 1] ?? "";
  return `Atualização de ${m} de ${year}`;
}

function normalize(text: string): string {
  return text
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function RecipePhoto({
  recipe,
  className,
}: {
  recipe: Recipe;
  className: string;
}) {
  if (recipe.imageUrl) {
    return (
      <img
        src={recipe.imageUrl}
        alt={`Foto de ${recipe.name}`}
        className={className}
        loading="lazy"
      />
    );
  }
  return (
    <div
      className={`${className} flex items-center justify-center bg-[var(--surface-alt)]`}
      aria-label={`Sem foto de ${recipe.name}`}
    >
      <UtensilsCrossed className="h-10 w-10 text-[var(--dim)]" />
    </div>
  );
}

function FavoriteButton({
  recipe,
  onToggle,
}: {
  recipe: Recipe;
  onToggle: (slug: string) => void;
}) {
  return (
    <button
      type="button"
      aria-label={
        recipe.favorite
          ? `Desfavoritar ${recipe.name}`
          : `Favoritar ${recipe.name}`
      }
      aria-pressed={recipe.favorite}
      onClick={(e) => {
        e.stopPropagation();
        onToggle(recipe.slug);
      }}
      className="flex h-10 w-10 items-center justify-center rounded-full bg-black/35 text-white backdrop-blur-sm transition-colors"
    >
      <Heart
        className="h-5 w-5"
        fill={recipe.favorite ? "#f0b23e" : "transparent"}
        stroke={recipe.favorite ? "#f0b23e" : "currentColor"}
      />
    </button>
  );
}

function RecipeCard({
  recipe,
  isNew,
  featured,
  onOpen,
  onToggleFavorite,
}: {
  recipe: Recipe;
  isNew: boolean;
  featured?: boolean;
  onOpen: (slug: string) => void;
  onToggleFavorite: (slug: string) => void;
}) {
  return (
    <article
      className={`group relative cursor-pointer overflow-hidden rounded-[var(--radius)] bg-[var(--surface)] shadow-sm ring-1 ring-[var(--border)] ${
        featured ? "sm:col-span-2" : ""
      }`}
      onClick={() => onOpen(recipe.slug)}
    >
      <div className="relative">
        <RecipePhoto
          recipe={recipe}
          className={`w-full object-cover ${featured ? "aspect-[16/9]" : "aspect-[4/3]"}`}
        />
        <div className="absolute right-2 top-2">
          <FavoriteButton recipe={recipe} onToggle={onToggleFavorite} />
        </div>
        {isNew && (
          <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-[var(--highlight)] px-2.5 py-1 text-xs font-bold text-[var(--on-highlight)]">
            <Sparkles className="h-3.5 w-3.5" /> Novo
          </span>
        )}
      </div>
      <div className="p-3.5">
        <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--accent)]">
          {recipe.category === "sobremesa" ? (
            <Cake className="h-3.5 w-3.5" />
          ) : (
            <Sandwich className="h-3.5 w-3.5" />
          )}
          {recipe.category === "sobremesa" ? "Sobremesa" : "Lanche"}
        </p>
        <h3
          className={`font-display mt-1 font-bold leading-snug text-[var(--text)] ${
            featured ? "text-2xl" : "text-lg"
          }`}
        >
          {recipe.name}
        </h3>
        <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[var(--dim)]">
          <span className="inline-flex items-center gap-1">
            <Clock className="h-4 w-4" /> {recipe.prepTime}
          </span>
          <span className="inline-flex items-center gap-1">
            <Users className="h-4 w-4" /> {recipe.yieldText}
          </span>
        </p>
      </div>
    </article>
  );
}

function RecipeDetail({
  recipe,
  isNew,
  onClose,
  onToggleFavorite,
}: {
  recipe: Recipe;
  isNew: boolean;
  onClose: () => void;
  onToggleFavorite: (slug: string) => void;
}) {
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[var(--bg)]">
      <div className="mx-auto max-w-3xl pb-safe">
        <div className="relative">
          <RecipePhoto
            recipe={recipe}
            className="aspect-[16/10] w-full object-cover"
          />
          <button
            type="button"
            aria-label="Voltar para as receitas"
            onClick={onClose}
            className="absolute left-3 top-3 flex h-11 w-11 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-sm"
            style={{ marginTop: "env(safe-area-inset-top)" }}
          >
            <ArrowLeft className="h-6 w-6" />
          </button>
          <div className="absolute right-3 top-3" style={{ marginTop: "env(safe-area-inset-top)" }}>
            <FavoriteButton recipe={recipe} onToggle={onToggleFavorite} />
          </div>
        </div>

        <div className="px-4 pt-5 sm:px-6">
          <p className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[var(--accent)]">
            <span className="inline-flex items-center gap-1.5">
              {recipe.category === "sobremesa" ? (
                <Cake className="h-4 w-4" />
              ) : (
                <Sandwich className="h-4 w-4" />
              )}
              {recipe.category === "sobremesa" ? "Sobremesa" : "Lanche"}
            </span>
            <span aria-hidden="true">·</span>
            <span>{batchLabel(recipe.batch)}</span>
            {isNew && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[var(--highlight)] px-2 py-0.5 font-bold normal-case tracking-normal text-[var(--on-highlight)]">
                <Sparkles className="h-3.5 w-3.5" /> Novo
              </span>
            )}
          </p>
          <h2 className="font-display mt-2 text-3xl font-extrabold leading-tight text-[var(--text)]">
            {recipe.name}
          </h2>

          <dl className="mt-4 grid grid-cols-3 gap-2">
            <div className="rounded-xl bg-[var(--surface)] p-3 ring-1 ring-[var(--border)]">
              <dt className="text-xs font-medium text-[var(--dim)]">Preparo</dt>
              <dd className="mt-0.5 text-sm font-semibold text-[var(--text)]">
                {recipe.prepTime}
              </dd>
            </div>
            <div className="rounded-xl bg-[var(--surface)] p-3 ring-1 ring-[var(--border)]">
              <dt className="text-xs font-medium text-[var(--dim)]">
                {recipe.extraTime ? recipe.extraTime.split(":")[0] : "Extra"}
              </dt>
              <dd className="mt-0.5 text-sm font-semibold text-[var(--text)]">
                {recipe.extraTime
                  ? recipe.extraTime.replace(/^[^:]+:\s*/, "")
                  : "—"}
              </dd>
            </div>
            <div className="rounded-xl bg-[var(--surface)] p-3 ring-1 ring-[var(--border)]">
              <dt className="text-xs font-medium text-[var(--dim)]">
                Rendimento
              </dt>
              <dd className="mt-0.5 text-sm font-semibold text-[var(--text)]">
                {recipe.yieldText}
              </dd>
            </div>
          </dl>

          <section aria-label="Ingredientes" className="mt-7">
            <h3 className="font-display text-xl font-bold text-[var(--text)]">
              Ingredientes
            </h3>
            {recipe.ingredientGroups.map((g, gi) => (
              <div key={gi} className="mt-3">
                {g.group && (
                  <h4 className="text-sm font-bold uppercase tracking-wide text-[var(--accent)]">
                    {g.group}
                  </h4>
                )}
                <ul className="mt-1.5 divide-y divide-[var(--border)] rounded-xl bg-[var(--surface)] px-4 ring-1 ring-[var(--border)]">
                  {g.items.map((item, ii) => (
                    <li
                      key={ii}
                      className="flex items-start gap-2.5 py-2.5 text-base text-[var(--text)]"
                    >
                      <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section aria-label="Modo de preparo" className="mt-7">
            <h3 className="font-display text-xl font-bold text-[var(--text)]">
              Modo de preparo
            </h3>
            <ol className="mt-3 space-y-3">
              {recipe.steps.map((step, si) => (
                <li key={si} className="flex gap-3">
                  <span className="font-display flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-base font-bold text-[var(--on-accent)]">
                    {si + 1}
                  </span>
                  <p className="pt-1 text-base leading-relaxed text-[var(--text)]">
                    {step}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          <div className="h-10" />
        </div>
      </div>
    </div>
  );
}

export function App() {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<CategoryFilter>("todas");
  const [openSlug, setOpenSlug] = useState<string | null>(null);

  const recipesQuery = useQuery({
    queryKey: ["recipes"],
    queryFn: () => api.listRecipes({}),
  });

  const favoriteMutation = useMutation({
    mutationFn: async (slug: string) => await api.toggleFavorite({ slug }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["recipes"] }),
  });

  const seedMutation = useMutation({
    mutationFn: async () => await api.seedRecipes({}),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["recipes"] }),
  });

  const data = recipesQuery.data;
  const recipes = data?.recipes ?? [];
  const latestBatch = data?.latestBatch ?? null;

  const novidades = useMemo(
    () =>
      latestBatch
        ? recipes.filter((r) => r.batch === latestBatch)
        : [],
    [recipes, latestBatch],
  );

  const filtered = useMemo(() => {
    const q = normalize(search.trim());
    return recipes.filter((r) => {
      if (filter === "sobremesa" && r.category !== "sobremesa") return false;
      if (filter === "lanche" && r.category !== "lanche") return false;
      if (filter === "favoritas" && !r.favorite) return false;
      if (!q) return true;
      if (normalize(r.name).includes(q)) return true;
      return r.ingredientGroups.some((g) =>
        g.items.some((item) => normalize(item).includes(q)),
      );
    });
  }, [recipes, filter, search]);

  const openRecipe = openSlug
    ? recipes.find((r) => r.slug === openSlug) ?? null
    : null;

  const desserts = recipes.filter((r) => r.category === "sobremesa").length;
  const snacks = recipes.length - desserts;

  const chips: { key: CategoryFilter; label: string }[] = [
    { key: "todas", label: "Todas" },
    { key: "sobremesa", label: "Sobremesas" },
    { key: "lanche", label: "Lanches" },
    { key: "favoritas", label: "Favoritas" },
  ];

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <SafeAreaTopScrim backgroundColor="var(--bg)" />

      <main className="mx-auto max-w-5xl px-4 pb-10 pt-6 sm:px-6">
        <header>
          <h1 className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight">
            Escolhe uma
            <br />e faz hoje.
          </h1>
          <p className="mt-3 max-w-md text-base leading-relaxed text-[var(--dim)]">
            Sobremesas e lanches simples, com quantidades conferidas. Sem curso,
            sem complicação — só a receita.
          </p>
          {data && data.total > 0 && (
            <p className="mt-3 text-sm font-semibold text-[var(--accent)]">
              {data.total} receitas · {desserts} sobremesas · {snacks} lanches
              · 10 novas todo mês
            </p>
          )}
        </header>

        {recipesQuery.isPending && (
          <p className="py-16 text-center text-base text-[var(--dim)]">
            Carregando as receitas…
          </p>
        )}

        {recipesQuery.isError && (
          <div className="py-16 text-center">
            <p className="text-base text-[var(--text)]">
              Não consegui carregar as receitas agora.
            </p>
            <button
              type="button"
              onClick={() => recipesQuery.refetch()}
              className="mt-4 rounded-full bg-[var(--accent)] px-5 py-2.5 font-semibold text-[var(--on-accent)]"
            >
              Tentar de novo
            </button>
          </div>
        )}

        {data && data.total === 0 && (
          <div className="py-16 text-center">
            <UtensilsCrossed className="mx-auto h-10 w-10 text-[var(--dim)]" />
            <p className="mt-3 text-base text-[var(--text)]">
              As receitas ainda não foram carregadas no sistema.
            </p>
            <button
              type="button"
              disabled={seedMutation.isPending}
              onClick={() => seedMutation.mutate()}
              className="mt-4 rounded-full bg-[var(--accent)] px-5 py-2.5 font-semibold text-[var(--on-accent)] disabled:opacity-60"
            >
              {seedMutation.isPending
                ? "Carregando receitas…"
                : "Carregar as 30 receitas"}
            </button>
            {seedMutation.isError && (
              <p className="mt-3 text-sm text-red-600">
                Não deu pra carregar agora. Tenta de novo em instantes.
              </p>
            )}
          </div>
        )}

        {data && data.total > 0 && (
          <>
            {novidades.length > 0 && latestBatch && (
              <section aria-label="Novidades" className="mt-8">
                <div className="flex items-baseline justify-between gap-3">
                  <h2 className="font-display text-2xl font-extrabold">
                    Novidades de{" "}
                    {MONTHS[Number(latestBatch.split("-")[1]) - 1] ?? ""}
                  </h2>
                  <span className="text-sm font-medium text-[var(--dim)]">
                    {novidades.length} receitas novas
                  </span>
                </div>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {novidades.map((r, i) => (
                    <RecipeCard
                      key={r.slug}
                      recipe={r}
                      isNew
                      featured={i === 0}
                      onOpen={setOpenSlug}
                      onToggleFavorite={(slug) => favoriteMutation.mutate(slug)}
                    />
                  ))}
                </div>
              </section>
            )}

            <section aria-label="Todas as receitas" className="mt-10">
              <h2 className="font-display text-2xl font-extrabold">
                Todas as receitas
              </h2>

              <div className="relative mt-4">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-[var(--dim)]" />
                <input
                  type="search"
                  aria-label="Buscar receita ou ingrediente"
                  placeholder="Buscar por nome ou ingrediente…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="min-h-12 w-full rounded-full bg-[var(--surface)] pl-11 pr-4 text-base text-[var(--text)] ring-1 ring-[var(--border)] placeholder:text-[var(--dim)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                />
              </div>

              <div
                className="mt-3 flex flex-wrap gap-2"
                role="group"
                aria-label="Filtrar receitas"
              >
                {chips.map((chip) => (
                  <button
                    key={chip.key}
                    type="button"
                    aria-pressed={filter === chip.key}
                    onClick={() => setFilter(chip.key)}
                    className={`min-h-10 rounded-full px-4 text-sm font-semibold transition-colors ${
                      filter === chip.key
                        ? "bg-[var(--accent)] text-[var(--on-accent)]"
                        : "bg-[var(--surface)] text-[var(--text)] ring-1 ring-[var(--border)]"
                    }`}
                  >
                    {chip.label}
                  </button>
                ))}
              </div>

              {filtered.length === 0 ? (
                <p className="py-12 text-center text-base text-[var(--dim)]">
                  {filter === "favoritas" && !search
                    ? "Você ainda não favoritou nenhuma receita. Toque no coração de uma receita pra guardar ela aqui."
                    : "Nenhuma receita encontrada com essa busca."}
                </p>
              ) : (
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {filtered.map((r) => (
                    <RecipeCard
                      key={r.slug}
                      recipe={r}
                      isNew={!!latestBatch && r.batch === latestBatch}
                      onOpen={setOpenSlug}
                      onToggleFavorite={(slug) => favoriteMutation.mutate(slug)}
                    />
                  ))}
                </div>
              )}
            </section>
          </>
        )}

        <footer className="mt-12 border-t border-[var(--border)] pt-5 pb-2">
          <a
            href="https://github.com/joaopedroremidio70-lab/receitasimples.git"
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-[var(--accent)]"
          >
            Código deste sistema no GitHub
            <ExternalLink className="h-4 w-4" />
          </a>
        </footer>
      </main>

      {openRecipe && (
        <RecipeDetail
          recipe={openRecipe}
          isNew={!!latestBatch && openRecipe.batch === latestBatch}
          onClose={() => setOpenSlug(null)}
          onToggleFavorite={(slug) => favoriteMutation.mutate(slug)}
        />
      )}
    </div>
  );
}
