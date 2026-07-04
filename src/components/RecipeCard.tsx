import type { Recipe } from '../api';

interface Props {
  recipe: Recipe;
  onDelete: (id: string) => void;
}

export function RecipeCard({ recipe, onDelete }: Props) {
  return (
    <article className="card recipe">
      <header>
        <h3>{recipe.title}</h3>
        <button className="danger" onClick={() => onDelete(recipe.id)} aria-label="Supprimer">
          ✕
        </button>
      </header>
      {recipe.description && <p className="desc">{recipe.description}</p>}
      <div className="meta">
        <span>⏱ {recipe.prepTimeMinutes} min</span>
        <span>🍽 {recipe.servings} pers.</span>
      </div>
      {recipe.ingredients.length > 0 && (
        <ul className="ingredients">
          {recipe.ingredients.map((ing, i) => (
            <li key={i}>{ing}</li>
          ))}
        </ul>
      )}
      {recipe.tags.length > 0 && (
        <div className="tags">
          {recipe.tags.map((t) => (
            <span className="tag" key={t}>
              {t}
            </span>
          ))}
        </div>
      )}
    </article>
  );
}
