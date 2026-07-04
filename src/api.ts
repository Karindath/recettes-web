// Typed client for the recettes-api backend. All calls go through /api,
// which Vite proxies to http://localhost:4000 in dev (see vite.config.ts).

export interface Recipe {
  id: string;
  title: string;
  description: string;
  ingredients: string[];
  steps: string[];
  prepTimeMinutes: number;
  servings: number;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export type RecipeInput = Omit<Recipe, 'id' | 'createdAt' | 'updatedAt'>;

const BASE = '/api/recipes';

async function json<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    const msg = body.errors?.join(', ') || body.error || `HTTP ${res.status}`;
    throw new Error(msg);
  }
  return res.status === 204 ? (undefined as T) : ((await res.json()) as T);
}

export function listRecipes(search = ''): Promise<Recipe[]> {
  const qs = search ? `?search=${encodeURIComponent(search)}` : '';
  return fetch(`${BASE}${qs}`).then((r) => json<Recipe[]>(r));
}

export function createRecipe(input: Partial<RecipeInput>): Promise<Recipe> {
  return fetch(BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  }).then((r) => json<Recipe>(r));
}

export function updateRecipe(id: string, patch: Partial<RecipeInput>): Promise<Recipe> {
  return fetch(`${BASE}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(patch),
  }).then((r) => json<Recipe>(r));
}

export function deleteRecipe(id: string): Promise<void> {
  return fetch(`${BASE}/${id}`, { method: 'DELETE' }).then((r) => json<void>(r));
}
