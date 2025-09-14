import axios from "axios";

const API_KEY = "API_KEY"; 
const BASE_URL = "https://api.spoonacular.com/recipes";

export const searchRecipes = async (query) => {
  try {
    const response = await axios.get(
      `${BASE_URL}/complexSearch?apiKey=${API_KEY}&number=20&query=${query}`
    );
    return response.data.results;
  } catch (error) {
    console.error(error);
    return [];
  }
};

export const getRecipeDetails = async (id) => {
  try {
    const response = await axios.get(
      `${BASE_URL}/${id}/information?apiKey=${API_KEY}`
    );
    return response.data;
  } catch (error) {
    console.error(error);
    return null;
  }
};
