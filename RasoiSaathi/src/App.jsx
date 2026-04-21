
import { useState } from "react";
import SearchBar from "./components/SearchBar";
import RecipeGrid from "./components/RecipeGrid";
import RecipeModal from "./components/RecipeModal";
import { fetchSearch, fetchRandom, fetchDetails } from "./api/recipeApi";

export default function App() {
  const [query, setQuery] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [message, setMessage] = useState("");
  const [modalData, setModalData] = useState(null);

  // Search
  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return setMessage("Please enter a recipe name");

    setMessage(`Searching for "${query}"...`);
    const data = await fetchSearch(query);

    if (data.meals) {
      setRecipes(data.meals);
      setMessage("");
    } else {
      setRecipes([]);
      setMessage(`No results found for "${query}".`);
    }
  };

  // Random
  const handleRandom = async () => {
    setMessage("Fetching a random recipe...");
    const data = await fetchRandom();

    if (data.meals) {
      setRecipes(data.meals);
      setMessage("");
    } else {
      setMessage("Could not fetch random recipe");
    }
  };

  // Fetch details for modal
  const openDetails = async (id) => {
    setModalData("loading");
    const data = await fetchDetails(id);

    if (data.meals) {
      setModalData(data.meals[0]);
    } else {
      setModalData("error");
    }
  };

  return (
    <div className="bg-[#faf8f5] min-h-screen p-6 text-gray-800 font-[Poppins]">
      <div className="max-w-6xl mx-auto text-center">
        <h1 className="text-4xl font-bold mb-6">RasoiSathi</h1>

        <SearchBar query={query} setQuery={setQuery} onSearch={handleSearch} />

        <button
          onClick={handleRandom}
          className="bg-orange-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-orange-600 shadow-md"
        >
          Get Random Recipe
        </button>

        {message && (
          <div className="mt-6 max-w-xl mx-auto p-3 bg-orange-100 border border-orange-300 text-orange-700 rounded-lg">
            {message}
          </div>
        )}

        <RecipeGrid recipes={recipes} onSelect={openDetails} />
      </div>

      <RecipeModal data={modalData} onClose={() => setModalData(null)} />
    </div>
  );
}
