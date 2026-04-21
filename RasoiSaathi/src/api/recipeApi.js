// src/api/recipeApi.js

export const SEARCH_API_URL = "https://www.themealdb.com/api/json/v1/1/search.php?s=";
export const RANDOM_API_URL = "https://www.themealdb.com/api/json/v1/1/random.php";
export const LOOKUP_API_URL = "https://www.themealdb.com/api/json/v1/1/lookup.php?i=";

export const fetchSearch = async (query) => {
  const res = await fetch(`${SEARCH_API_URL}${query}`);
  return res.json();
};

export const fetchRandom = async () => {
  const res = await fetch(RANDOM_API_URL);
  return res.json();
};

export const fetchDetails = async (id) => {
  const res = await fetch(`${LOOKUP_API_URL}${id}`);
  return res.json();
};
