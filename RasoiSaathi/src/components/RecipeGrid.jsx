// src/components/RecipeGrid.jsx
import RecipeCard from "./RecipeCard";

export default function RecipeGrid({ recipes, onSelect }) {
  // If recipes is undefined or null → show nothing safely
  if (!recipes || recipes.length === 0) {
    return null;
  }

  // If only 1 recipe → center using flexbox
  if (recipes.length === 1) {
    return (
      <div className="flex justify-center mt-8">
        <RecipeCard recipe={recipes[0]} onClick={onSelect} />
      </div>
    );
  }

  // Otherwise render normal grid
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-8 place-items-center">
      {recipes.map((r) => (
        <RecipeCard key={r.idMeal} recipe={r} onClick={onSelect} />
      ))}
    </div>
  );
}
