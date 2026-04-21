// src/components/SearchBar.jsx
export default function SearchBar({ query, setQuery, onSearch }) {
  return (
    <form
      onSubmit={onSearch}
      className="flex max-w-xl mx-auto mb-6 shadow-lg rounded-lg overflow-hidden"
    >
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search Recipe by name (eg. 'potato')"
        className="flex-1 p-3 border border-orange-400 outline-none"
      />
      <button
        type="submit"
        className="bg-orange-500 text-white px-6 font-semibold hover:bg-orange-600"
      >
        Search
      </button>
    </form>
  );
}
