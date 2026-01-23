// The model file holds all the business logic, state management, and http library of the application
// It recieve instructions from the controller and send data to the controller
// It does not know the existence of the view
import { API_URL } from './config.js';
import { getJSON } from './helpers.js';

export const state = {
  // contains the recipe that the controller will use
  recipe: {},
};

export const loadRecipe = async function (id) {
  try {
    //uses the function from helpers and pass the variable from config + id (that will be added in the controller file)
    const data = await getJSON(`${API_URL}/${id}`);

    const { recipe } = data.data; // this is the same as writing: let recipe = data.data.recipe; But using destructuring

    // the code bellow was done to create an object changing the name of keys using underscore
    state.recipe = {
      id: recipe.id,
      title: recipe.title,
      publisher: recipe.publisher,
      sourceUrl: recipe.source_url,
      image: recipe.image_url,
      servings: recipe.servings,
      cookingTime: recipe.cooking_time,
      ingredients: recipe.ingredients,
    };
  } catch (err) {
    console.error(`deu o seguinte erro: ${err}`);
  }
};
