// The model file holds all the business logic, state management, and http library of the application
// It recieve instructions from the controller and send data to the controller
// It does not know the existence of the view

export const state = {
  // contains the recipe that the controller will use
  recipe: {},
};

export const loadRecipe = async function (id) {
  try {
    const res = await fetch(
      `https://forkify-api.jonas.io/api/v2/recipes/${id}`
    );
    const data = await res.json();
    // uses the API error response to display a more meaningful error message
    if (!res.ok) throw new Error(`${data.message} (${res.status})`);

    const { recipe } = data.data; // this is the same as writing: let recipe = data.data.recipe; But using destructuring
    // the code bellow was done to change the name of keys using underscore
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

    console.log(state.recipe);
  } catch (err) {
    alert(err);
  }
};
