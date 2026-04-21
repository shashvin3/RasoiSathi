// src/components/RecipeCard.jsx
export default function RecipeCard({ recipe, onClick }) {
  return (
    <div
      className="bg-white shadow-lg rounded-lg cursor-pointer hover:scale-105 transition"
      onClick={() => onClick(recipe.idMeal)}
    >
      <img
        src={recipe.strMealThumb}
        alt={recipe.strMeal}
        className="w-full h-56 object-cover rounded-t-lg"
      />
      <h3 className="p-4 font-bold text-lg">{recipe.strMeal}</h3>
    </div>
  );
}
