// The controller is responsible to orchestrate the communication between view and model
// It holds the application logic.
// Handles the UI events and dispatches tasks to model and view

import '../sass/main.scss'; // vite

import * as model from './model.js';
import recipeView from './views/recipeView.js';

// const timeout = function (s) {
//   return new Promise(function (_, reject) {
//     setTimeout(function () {
//       reject(new Error(`Request took too long! Timeout after ${s} second`));
//     }, s * 1000);
//   });
// };

// NEW API URL (instead of the one shown in the video)
// https://forkify-api.jonas.io

///////////////////////////////////////

const controlRecipe = async function () {
  try {
    const id = window.location.hash.slice(1); // get the # from the url
    if (!id) return;
    recipeView.renderSpinner();
    // 1 - loading recipe
    // this is an async function, so it returns a promise. Use the await keyword
    await model.loadRecipe(id);

    // 2 - render recipe
    // pass the data from the model into the class 'recipeView' from the view file
    recipeView.render(model.state.recipe);
  } catch (err) {
    alert(err);
  }
};

// window.addEventListener('hashchange', showRecipe); // listen to the changes on the urls´s #
// window.addEventListener('load', showRecipe); // execute the function on load to show the recipe
// better way to handle different events triggering the same function:
// ['hashchange', 'load'].forEach(event =>
//   window.addEventListener(event, controlRecipe)
// );

// create an init function so it is called right at the beginning
const init = function () {
  recipeView.addHandlerRender(controlRecipe);
};
init();
