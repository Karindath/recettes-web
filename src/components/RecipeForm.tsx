import { useState } from 'react';
import type { RecipeInput } from '../api';

interface Props {
  onCreate: (input: Partial<RecipeInput>) => Promise<void>;
}

/** Compact "add a recipe" form. Comma-separated fields become string arrays. */
export function RecipeForm({ onCreate }: Props) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [ingredients, setIngredients] = useState('');
  const [prepTime, setPrepTime] = useState('');
  const [servings, setServings] = useState('');
  const [busy, setBusy] = useState(false);

  const toList = (s: string) =>
    s.split(',').map((x) => x.trim()).filter(Boolean);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || busy) return;
    setBusy(true);
    try {
      await onCreate({
        title: title.trim(),
        description: description.trim(),
        ingredients: toList(ingredients),
        prepTimeMinutes: Number(prepTime) || 0,
        servings: Number(servings) || 1,
      });
      setTitle('');
      setDescription('');
      setIngredients('');
      setPrepTime('');
      setServings('');
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="card form" onSubmit={submit}>
      <h2>Ajouter une recette</h2>
      <input placeholder="Titre *" value={title} onChange={(e) => setTitle(e.target.value)} />
      <input placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
      <input placeholder="Ingrédients (séparés par des virgules)" value={ingredients} onChange={(e) => setIngredients(e.target.value)} />
      <div className="row">
        <input type="number" placeholder="Temps (min)" value={prepTime} onChange={(e) => setPrepTime(e.target.value)} />
        <input type="number" placeholder="Portions" value={servings} onChange={(e) => setServings(e.target.value)} />
      </div>
      <button type="submit" disabled={busy || !title.trim()}>
        {busy ? 'Ajout…' : 'Ajouter'}
      </button>
    </form>
  );
}
