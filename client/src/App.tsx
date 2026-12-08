import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, Cake, Clock, Heart, LogOut, Plus, Search, Save, Sandwich, Trash2, UtensilsCrossed, Users, X } from "lucide-react";

type IngredientGroup = { group: string | null; items: string[] };
type Recipe = {
  id?: string; slug: string; name: string; category: "sobremesa" | "lanche";
  ingredientGroups: IngredientGroup[]; steps: string[]; prepTime: string; extraTime: string;
  yieldText: string; note: string; sources: string[]; batch: string; imageUrl: string;
  imageMime: string; published: boolean; favorite?: boolean;
};
type Filter = "todas" | "sobremesa" | "lanche" | "favoritas";

const env = (import.meta as any).env ?? {};
const API_URL = env.VITE_SUPABASE_URL || "https://ypreloexmisbxzfmuett.supabase.co";
const API_KEY = env.VITE_SUPABASE_PUBLISHABLE_KEY || "";
const headers = { apikey: API_KEY, Authorization: `Bearer ${API_KEY}`, "Content-Type": "application/json" };

async function api(path: string, init: RequestInit = {}) {
  const response = await fetch(`${API_URL}/rest/v1/${path}`, { ...init, headers: { ...headers, ...(init.headers || {}) } });
  const body = await response.text();
  if (!response.ok) {
    let message = body;
    try { message = JSON.parse(body).message || JSON.parse(body).hint || body; } catch {}
    throw new Error(message || "Não foi possível concluir a operação.");
  }
  return body ? JSON.parse(body) : null;
}
function normalize(value: string) { return value.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); }
function slugify(value: string) { return normalize(value).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
function emptyForm(): Recipe {
  return { slug: "", name: "", category: "sobremesa", ingredientGroups: [{ group: null, items: [] }], steps: [], prepTime: "", extraTime: "", yieldText: "", note: "", sources: [], batch: "base", imageUrl: "", imageMime: "image/jpeg", published: true };
}
function ingredientText(recipe: Recipe) {
  return recipe.ingredientGroups.map(group => [group.group ? `[${group.group}]` : "", ...group.items].filter(Boolean).join("\n")).join("\n");
}
function parseIngredients(value: string): IngredientGroup[] {
  const groups: IngredientGroup[] = [{ group: null, items: [] }];
  value.split("\n").map(line => line.trim()).filter(Boolean).forEach(line => {
    const heading = line.match(/^\[(.+)\]$/);
    if (heading) groups.push({ group: heading[1], items: [] });
    else groups[groups.length - 1].items.push(line);
  });
  return groups.filter(group => group.items.length || group.group);
}

function Photo({ recipe, className }: { recipe: Recipe; className: string }) {
  return recipe.imageUrl
    ? <img src={recipe.imageUrl} alt={`Foto de ${recipe.name}`} className={className} loading="lazy" />
    : <div className={`${className} flex items-center justify-center bg-[var(--surface-alt)]`}><UtensilsCrossed className="h-10 w-10 text-[var(--dim)]" /></div>;
}
function FavoriteButton({ active, onClick }: { active: boolean; onClick: (event: any) => void }) {
  return <button type="button" aria-label={active ? "Remover dos favoritos" : "Adicionar aos favoritos"} onClick={onClick} className="flex h-10 w-10 items-center justify-center rounded-full bg-black/40 text-white"><Heart className="h-5 w-5" fill={active ? "#e39a1e" : "transparent"} stroke={active ? "#e39a1e" : "currentColor"} /></button>;
}
function RecipeCard({ recipe, isNew, onOpen, onFavorite }: { recipe: Recipe; isNew: boolean; onOpen: () => void; onFavorite: () => void }) {
  return <article className="group cursor-pointer overflow-hidden rounded-[var(--radius)] bg-[var(--surface)] shadow-sm ring-1 ring-[var(--border)]" onClick={onOpen}>
    <div className="relative"><Photo recipe={recipe} className="aspect-[4/3] w-full object-cover" /><div className="absolute right-2 top-2"><FavoriteButton active={!!recipe.favorite} onClick={event => { event.stopPropagation(); onFavorite(); }} /></div>{isNew && <span className="absolute left-2 top-2 rounded-full bg-[var(--highlight)] px-2.5 py-1 text-xs font-bold text-[var(--on-highlight)]">Novo</span>}</div>
    <div className="p-3.5"><p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--accent)]">{recipe.category === "sobremesa" ? <Cake className="h-3.5 w-3.5" /> : <Sandwich className="h-3.5 w-3.5" />}{recipe.category === "sobremesa" ? "Sobremesa" : "Lanche"}</p><h3 className="font-display mt-1 text-lg font-bold leading-snug text-[var(--text)]">{recipe.name}</h3><p className="mt-1.5 flex flex-wrap items-center gap-x-3 text-sm text-[var(--dim)]"><span className="inline-flex items-center gap-1"><Clock className="h-4 w-4" />{recipe.prepTime}</span><span className="inline-flex items-center gap-1"><Users className="h-4 w-4" />{recipe.yieldText}</span></p></div>
  </article>;
}
function Detail({ recipe, favorite, onClose, onFavorite }: { recipe: Recipe; favorite: boolean; onClose: () => void; onFavorite: () => void }) {
  return <div className="fixed inset-0 z-40 overflow-y-auto bg-[var(--bg)]"><div className="mx-auto max-w-3xl pb-10"><div className="relative"><Photo recipe={recipe} className="aspect-[16/10] w-full object-cover" /><button onClick={onClose} className="absolute left-3 top-3 flex h-11 w-11 items-center justify-center rounded-full bg-black/45 text-white"><ArrowLeft /></button><div className="absolute right-3 top-3"><FavoriteButton active={favorite} onClick={onFavorite} /></div></div><div className="px-4 pt-5 sm:px-6"><p className="text-xs font-bold uppercase tracking-wide text-[var(--accent)]">{recipe.category === "sobremesa" ? "Sobremesa" : "Lanche"}</p><h2 className="font-display mt-2 text-3xl font-extrabold text-[var(--text)]">{recipe.name}</h2><dl className="mt-4 grid grid-cols-2 gap-2"><div className="rounded-xl bg-[var(--surface)] p-3 ring-1 ring-[var(--border)]"><dt className="text-xs text-[var(--dim)]">Preparo</dt><dd className="mt-1 text-sm font-semibold">{recipe.prepTime}</dd></div><div className="rounded-xl bg-[var(--surface)] p-3 ring-1 ring-[var(--border)]"><dt className="text-xs text-[var(--dim)]">Rendimento</dt><dd className="mt-1 text-sm font-semibold">{recipe.yieldText}</dd></div></dl><section className="mt-7"><h3 className="font-display text-xl font-bold">Ingredientes</h3>{recipe.ingredientGroups.map((group, index) => <div key={index} className="mt-3">{group.group && <h4 className="text-sm font-bold text-[var(--accent)]">{group.group}</h4>}<ul className="mt-1.5 divide-y divide-[var(--border)] rounded-xl bg-[var(--surface)] px-4 ring-1 ring-[var(--border)]">{group.items.map((item, i) => <li key={i} className="flex gap-2.5 py-2.5"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />{item}</li>)}</ul></div>)}</section><section className="mt-7"><h3 className="font-display text-xl font-bold">Modo de preparo</h3><ol className="mt-3 space-y-3">{recipe.steps.map((step, i) => <li key={i} className="flex gap-3"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] font-bold text-[var(--on-accent)]">{i + 1}</span><p className="pt-1 leading-relaxed">{step}</p></li>)}</ol></section>{recipe.note && <p className="mt-7 rounded-xl bg-[var(--surface)] p-4 text-sm text-[var(--dim)]">{recipe.note}</p>}</div></div></div>;
}

function AdminPanel() {
  const [password, setPassword] = useState("");
  const [logged, setLogged] = useState(false);
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [form, setForm] = useState<Recipe>(emptyForm());
  const [ingredients, setIngredients] = useState("");
  const [steps, setSteps] = useState("");
  const [editing, setEditing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const load = async () => { const rows = await api("rpc/admin_list_recipes", { method: "POST", body: JSON.stringify({ p_password: password }) }); setRecipes(rows || []); };
  const login = async (event: any) => {
    event.preventDefault(); setBusy(true); setError("");
    try {
      const ok = await api("rpc/admin_check_password", { method: "POST", body: JSON.stringify({ p_password: password }) });
      if (!ok) throw new Error("Senha incorreta. Confira e tente novamente.");
      await load(); setLogged(true); setMessage("");
    } catch (e: any) { setError(e.message || "Não foi possível entrar."); }
    finally { setBusy(false); }
  };
  const edit = (recipe: Recipe) => { setForm({ ...recipe }); setIngredients(ingredientText(recipe)); setSteps(recipe.steps.join("\n")); setEditing(true); setMessage(""); setError(""); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const fresh = () => { setForm(emptyForm()); setIngredients(""); setSteps(""); setEditing(true); setMessage(""); setError(""); };
  const save = async (event: any) => {
    event.preventDefault(); setBusy(true); setError(""); setMessage("");
    const next = { ...form, slug: form.slug || slugify(form.name), ingredientGroups: parseIngredients(ingredients), steps: steps.split("\n").map(s => s.trim()).filter(Boolean) };
    try {
      await api("rpc/admin_save_recipe", { method: "POST", body: JSON.stringify({ p_password: password, p_recipe: next }) });
      await load(); setEditing(false); setMessage("Receita salva e atualizada no site.");
    } catch (e: any) { setError(e.message || "Erro ao salvar receita."); }
    finally { setBusy(false); }
  };
  const remove = async (recipe: Recipe) => {
    if (!window.confirm(`Excluir "${recipe.name}"? Essa ação não pode ser desfeita.`)) return;
    setBusy(true); setError(""); setMessage("");
    try { await api("rpc/admin_delete_recipe", { method: "POST", body: JSON.stringify({ p_password: password, p_slug: recipe.slug }) }); await load(); setMessage("Receita excluída."); }
    catch (e: any) { setError(e.message || "Erro ao excluir."); }
    finally { setBusy(false); }
  };
  const change = (key: keyof Recipe, value: any) => setForm(current => ({ ...current, [key]: value }));

  if (!logged) return <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-5 py-12"><a href="/" className="mb-8 inline-flex items-center gap-2 text-sm text-[var(--dim)]"><ArrowLeft className="h-4 w-4" />Voltar ao site</a><div className="rounded-2xl bg-[var(--surface)] p-6 shadow-sm ring-1 ring-[var(--border)]"><p className="text-xs font-bold uppercase tracking-widest text-[var(--accent)]">Área restrita</p><h1 className="font-display mt-2 text-3xl font-extrabold">Painel administrativo</h1><p className="mt-2 text-sm text-[var(--dim)]">Digite sua senha para gerenciar as receitas.</p><form onSubmit={login} className="mt-6 space-y-4"><label className="block text-sm font-semibold">Senha<input autoComplete="current-password" type="password" value={password} onChange={e => setPassword(e.target.value)} required className="mt-2 min-h-12 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 outline-none focus:ring-2 focus:ring-[var(--accent)]" /></label>{error && <p className="text-sm text-red-600">{error}</p>}<button disabled={busy} className="min-h-12 w-full rounded-xl bg-[var(--accent)] px-4 font-bold text-[var(--on-accent)] disabled:opacity-60">{busy ? "Verificando..." : "Entrar"}</button></form></div></main>;

  return <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6"><header className="flex items-center justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-widest text-[var(--accent)]">Receitas Simples</p><h1 className="font-display mt-1 text-3xl font-extrabold">Painel administrativo</h1><p className="mt-1 text-sm text-[var(--dim)]">{recipes.length} receitas cadastradas</p></div><button onClick={() => { setLogged(false); setPassword(""); }} className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-[var(--border)] px-3 text-sm font-semibold"><LogOut className="h-4 w-4" />Sair</button></header>
    {message && <p className="mt-5 rounded-xl bg-[var(--accent-soft)] p-3 text-sm font-medium">{message}</p>}{error && <p className="mt-5 rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
    <div className="mt-6 flex flex-wrap gap-2"><button onClick={fresh} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[var(--accent)] px-4 font-bold text-[var(--on-accent)]"><Plus className="h-4 w-4" />Nova receita</button><a href="/" className="inline-flex min-h-11 items-center rounded-xl border border-[var(--border)] px-4 text-sm font-semibold">Ver site</a></div>
    {editing && <form onSubmit={save} className="mt-6 space-y-4 rounded-2xl bg-[var(--surface)] p-4 ring-1 ring-[var(--border)] sm:p-6"><div className="flex items-center justify-between"><h2 className="font-display text-xl font-bold">{form.id ? "Editar receita" : "Nova receita"}</h2><button type="button" onClick={() => setEditing(false)} aria-label="Fechar"><X /></button></div>
      <div className="grid gap-4 sm:grid-cols-2"><label className="text-sm font-semibold">Nome<input required value={form.name} onChange={e => change("name", e.target.value)} className="admin-input" /></label><label className="text-sm font-semibold">Categoria<select value={form.category} onChange={e => change("category", e.target.value)} className="admin-input"><option value="sobremesa">Sobremesa</option><option value="lanche">Lanche</option></select></label><label className="text-sm font-semibold">Tempo de preparo<input required value={form.prepTime} onChange={e => change("prepTime", e.target.value)} placeholder="15 min" className="admin-input" /></label><label className="text-sm font-semibold">Tempo extra<input value={form.extraTime} onChange={e => change("extraTime", e.target.value)} placeholder="Geladeira: 2 h" className="admin-input" /></label><label className="text-sm font-semibold">Rendimento<input required value={form.yieldText} onChange={e => change("yieldText", e.target.value)} placeholder="8 porções" className="admin-input" /></label><label className="text-sm font-semibold">URL da imagem<input value={form.imageUrl} onChange={e => change("imageUrl", e.target.value)} placeholder="https://..." className="admin-input" /></label></div>
      <label className="block text-sm font-semibold">Ingredientes<textarea required rows={7} value={ingredients} onChange={e => setIngredients(e.target.value)} placeholder={"Um ingrediente por linha\n[Para a cobertura]\nOutro ingrediente"} className="admin-input" /></label><label className="block text-sm font-semibold">Modo de preparo<textarea required rows={7} value={steps} onChange={e => setSteps(e.target.value)} placeholder="Uma etapa por linha" className="admin-input" /></label><label className="block text-sm font-semibold">Observação (opcional)<textarea rows={2} value={form.note} onChange={e => change("note", e.target.value)} className="admin-input" /></label><label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" checked={form.published} onChange={e => change("published", e.target.checked)} />Publicar no site</label><div className="flex flex-wrap gap-2"><button disabled={busy} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[var(--accent)] px-5 font-bold text-[var(--on-accent)] disabled:opacity-60"><Save className="h-4 w-4" />{busy ? "Salvando..." : "Salvar receita"}</button><button type="button" onClick={() => setEditing(false)} className="min-h-11 rounded-xl border border-[var(--border)] px-4">Cancelar</button></div></form>}
    <section className="mt-8"><h2 className="font-display text-xl font-bold">Receitas cadastradas</h2><div className="mt-3 divide-y divide-[var(--border)] rounded-2xl bg-[var(--surface)] ring-1 ring-[var(--border)]">{recipes.map(recipe => <div key={recipe.slug} className="flex items-center justify-between gap-3 p-3 sm:p-4"><div className="min-w-0"><p className="truncate font-semibold">{recipe.name}</p><p className="mt-1 text-xs text-[var(--dim)]">{recipe.category === "sobremesa" ? "Sobremesa" : "Lanche"} · {recipe.published ? "Publicada" : "Rascunho"}</p></div><div className="flex shrink-0 gap-2"><button onClick={() => edit(recipe)} className="min-h-9 rounded-lg border border-[var(--border)] px-3 text-sm font-semibold">Editar</button><button onClick={() => remove(recipe)} aria-label={`Excluir ${recipe.name}`} className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] text-red-600"><Trash2 className="h-4 w-4" /></button></div></div>)}</div></section>
  </main>;
}

export function App() {
  const isAdmin = window.location.search.includes("admin=1") || window.location.pathname.startsWith("/admin");
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Filter>("todas");
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<string[]>(() => { try { return JSON.parse(localStorage.getItem("receitas-favoritas") || "[]"); } catch { return []; } });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => { if (isAdmin) return; api("recipes?select=*&published=eq.true&order=name.asc").then(rows => setRecipes(rows || [])).catch(e => setError(e.message || "Não foi possível carregar as receitas.")).finally(() => setLoading(false)); }, [isAdmin]);
  const list = useMemo(() => recipes.map(recipe => ({ ...recipe, favorite: favorites.includes(recipe.slug) })), [recipes, favorites]);
  const latestBatch = list.map(r => r.batch).filter(b => /^\d{4}-\d{2}$/.test(b)).sort().at(-1);
  const filtered = useMemo(() => { const q = normalize(search.trim()); return list.filter(recipe => { if (filter === "sobremesa" && recipe.category !== "sobremesa") return false; if (filter === "lanche" && recipe.category !== "lanche") return false; if (filter === "favoritas" && !recipe.favorite) return false; return !q || normalize(recipe.name).includes(q) || recipe.ingredientGroups.some(g => g.items.some(item => normalize(item).includes(q))); }); }, [list, filter, search]);
  const opened = openSlug ? list.find(recipe => recipe.slug === openSlug) : null;
  const toggleFavorite = (slug: string) => setFavorites(current => { const next = current.includes(slug) ? current.filter(item => item !== slug) : [...current, slug]; try { localStorage.setItem("receitas-favoritas", JSON.stringify(next)); } catch {} return next; });
  if (isAdmin) return <AdminPanel />;
  const desserts = list.filter(r => r.category === "sobremesa").length;
  const snacks = list.length - desserts;
  return <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]"><main className="mx-auto max-w-5xl px-4 pb-10 pt-6 sm:px-6"><header><h1 className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight">Escolhe uma<br />e faz hoje.</h1><p className="mt-3 text-sm font-semibold text-[var(--accent)]">{list.length} receitas · {desserts} sobremesas · {snacks} lanches</p></header><section className="mt-10"><h2 className="font-display text-2xl font-extrabold">Todas as receitas</h2><div className="relative mt-4"><Search className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-[var(--dim)]" /><input type="search" aria-label="Buscar receita ou ingrediente" placeholder="Buscar receita ou ingrediente" value={search} onChange={e => setSearch(e.target.value)} className="min-h-12 w-full rounded-full bg-[var(--surface)] pl-11 pr-4 text-base ring-1 ring-[var(--border)] placeholder:text-[var(--dim)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]" /></div><div className="mt-3 flex flex-wrap gap-2">{([{ key: "todas", label: "Todas" }, { key: "sobremesa", label: "Sobremesas" }, { key: "lanche", label: "Lanches" }, { key: "favoritas", label: "Favoritas" }] as const).map(chip => <button key={chip.key} onClick={() => setFilter(chip.key)} aria-pressed={filter === chip.key} className={`min-h-10 rounded-full px-4 text-sm font-semibold ${filter === chip.key ? "bg-[var(--accent)] text-[var(--on-accent)]" : "bg-[var(--surface)] ring-1 ring-[var(--border)]"}`}>{chip.label}</button>)}</div>{loading ? <p className="py-12 text-center text-[var(--dim)]">Carregando receitas...</p> : error ? <p className="py-12 text-center text-red-600">{error}</p> : filtered.length === 0 ? <p className="py-12 text-center text-[var(--dim)]">{filter === "favoritas" && !search ? "Você ainda não favoritou nenhuma receita." : "Nenhuma receita encontrada."}</p> : <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">{filtered.map(recipe => <RecipeCard key={recipe.slug} recipe={recipe} isNew={!!latestBatch && recipe.batch === latestBatch} onOpen={() => setOpenSlug(recipe.slug)} onFavorite={() => toggleFavorite(recipe.slug)} />)}</div>}</section><footer className="mt-12 border-t border-[var(--border)] pt-5 text-center text-xs text-[var(--dim)]"><a href="/?admin=1" className="underline underline-offset-4">Área administrativa</a></footer></main>{opened && <Detail recipe={opened} favorite={!!opened.favorite} onClose={() => setOpenSlug(null)} onFavorite={() => toggleFavorite(opened.slug)} />}</div>;
}
