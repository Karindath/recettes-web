import { useEffect, useState, useCallback } from 'react';
import {
  listRecipes,
  createRecipe,
  deleteRecipe,
  type Recipe,
  type RecipeInput,
} from './api';
import { RecipeForm } from './components/RecipeForm';
import { RecipeCard } from './components/RecipeCard';

export function App() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [search, setSearch] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async (q = '') => {
    setLoading(true);
    setError(null);
    try {
      setRecipes(await listRecipes(q));
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  // Debounced search-as-you-type.
  useEffect(() => {
    const t = setTimeout(() => refresh(search), 250);
    return () => clearTimeout(t);
  }, [search, refresh]);

  async function handleCreate(input: Partial<RecipeInput>) {
    try {
      await createRecipe(input);
      await refresh(search);
    } catch (e) {
      setError((e as Error).message);
    }
  }

  async function handleDelete(id: string) {
    try {
      await deleteRecipe(id);
      setRecipes((rs) => rs.filter((r) => r.id !== id));
    } catch (e) {
      setError((e as Error).message);
    }
  }

  return (
    <div className="app">
      <header className="topbar">
        <h1>🍳 Carnet de recettes</h1>
        <input
          className="search"
          placeholder="Rechercher…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </header>

      {error && <div className="banner error">Erreur : {error}</div>}

      <main className="layout">
        <aside>
          <RecipeForm onCreate={handleCreate} />
        </aside>

        <section className="grid">
          {loading ? (
            <p className="muted">Chargement…</p>
          ) : recipes.length === 0 ? (
            <p className="muted">Aucune recette. Ajoutez-en une !</p>
          ) : (
            recipes.map((r) => <RecipeCard key={r.id} recipe={r} onDelete={handleDelete} />)
          )}
        </section>
      </main>
    </div>
  );
}
