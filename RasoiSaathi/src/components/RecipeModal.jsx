// src/components/RecipeModal.jsx
export default function RecipeModal({ data, onClose }) {
  if (!data) return null;

  const ingredientList = Array.from({ length: 20 }, (_, i) => i + 1)
    .map((n) => ({
      ingredient: data[`strIngredient${n}`],
      measure: data[`strMeasure${n}`],
    }))
    .filter((i) => i.ingredient);

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white max-w-2xl p-6 rounded-lg overflow-auto max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Loading */}
        {data === "loading" && (
          <p className="text-center text-orange-600 font-semibold">
            Loading details...
          </p>
        )}

        {/* Error */}
        {data === "error" && (
          <p className="text-center text-red-500 font-semibold">
            Something went wrong.
          </p>
        )}

        {/* Actual Data */}
        {typeof data === "object" && (
          <>
            <h2 className="text-2xl font-bold text-orange-500 mb-4">
              {data.strMeal}
            </h2>

            <img
              src={data.strMealThumb}
              alt={data.strMeal}
              className="rounded-lg mb-4 shadow"
            />

            <h3 className="border-b-2 border-orange-400 pb-1 font-semibold mt-4">
              Category: {data.strCategory}
            </h3>
            <h3 className="border-b-2 border-orange-400 pb-1 font-semibold mt-4">
              Area: {data.strArea}
            </h3>

            {/* Ingredients */}
            <h3 className="border-b-2 border-orange-400 pb-1 font-semibold mt-4">
              Ingredients
            </h3>
            <ul className="mt-2">
              {ingredientList.map((i, idx) => (
                <li key={idx} className="border-b py-1 text-sm">
                  {i.measure} {i.ingredient}
                </li>
              ))}
            </ul>

            {/* Instructions */}
            <h3 className="border-b-2 border-orange-400 pb-1 font-semibold mt-4">
              Instructions
            </h3>
            <p className="leading-relaxed mt-2">{data.strInstructions}</p>

            {/* Links */}
            {data.strYoutube && (
              <a
                href={data.strYoutube}
                target="_blank"
                className="text-orange-500 font-bold underline mt-4 block"
              >
                Watch on YouTube
              </a>
            )}

            {data.strSource && (
              <a
                href={data.strSource}
                target="_blank"
                className="text-orange-500 font-bold underline mt-2 block"
              >
                View Original Source
              </a>
            )}

            {/* Close Button */}
            <button
              onClick={onClose}
              className="mt-6 bg-gray-300 hover:bg-gray-400 px-4 py-2 rounded-lg font-semibold"
            >
              Close
            </button>
          </>
        )}
      </div>
    </div>
  );
}
