// The controller is responsible to orchestrate the communication between view and model
// It holds the application logic.
// Handles the UI events and dispatches tasks to model and view

import '../sass/main.scss'; // vite

import * as model from './model.js';
import recipeView from './views/recipeView.js';
import searchView from './views/searchView.js';
import resultsView from './views/resultsView.js';
import paginationView from './views/paginationView.js';
import bookmarksView from './views/bookmarkView.js';
import addRecipeView from './views/addRecipeView.js';
import { MODAL_CLOSE_SEC } from './config.js';

// Vite code to keep the page state after saving changes
// if (import.meta.hot) {
//   import.meta.hot.accept();
// }

const controlRecipe = async function () {
  try {
    const id = window.location.hash.slice(1); // get the # from the url
    if (!id) return;
    recipeView.renderSpinner();
    // update results view to mark selected search result
    resultsView.update(model.getSearchResultsPage());

    // 1 - loading recipe
    // this is an async function, so it returns a promise. Use the await keyword
    await model.loadRecipe(id);

    // 2 - render recipe
    // pass the data from the model into the class 'recipeView' from the view file
    recipeView.render(model.state.recipe);

    // 3 - updating bookmarks view
    bookmarksView.update(model.state.bookmarks);
  } catch (err) {
    recipeView.renderError();
    console.error(err);
  }
};

// window.addEventListener('hashchange', showRecipe); // listen to the changes on the urls´s #
// window.addEventListener('load', showRecipe); // execute the function on load to show the recipe
// better way to handle different events triggering the same function:
// ['hashchange', 'load'].forEach(event =>
//   window.addEventListener(event, controlRecipe)
// );

const controlSearchResults = async function () {
  try {
    resultsView.renderSpinner();
    // get search query
    const query = searchView.getQuery();
    if (!query) return;
    // load search data
    await model.loadSearchResults(query);
    // render results
    // pass in the render() only the page * 10 items from data array
    resultsView.render(model.getSearchResultsPage());

    // render pagination buttons
    paginationView.render(model.state.search);
  } catch (err) {
    console.log('erro no controlSearchResults:', err);
  }
};

// control the pagination
const controlPagination = function (goToPage) {
  // render results
  resultsView.render(model.getSearchResultsPage(goToPage));
  // render pagination buttons
  paginationView.render(model.state.search);
};

// increase or decrease servings
const controlServings = function (newServings) {
  // update recipe servings (in state)
  model.updateServings(newServings);
  // update the recipe view
  // recipeView.render(model.state.recipe);
  recipeView.update(model.state.recipe);
};

const controlAddBookmark = function () {
  // add / remove bookmark
  if (!model.state.recipe.bookmarked) {
    model.addBookmark(model.state.recipe);
  } else {
    model.deleteBookmark(model.state.recipe.id);
  }
  // update recipe view
  recipeView.update(model.state.recipe);

  // render bookmarks
  bookmarksView.render(model.state.bookmarks);
};

const controlBookmarks = function () {
  bookmarksView.render(model.state.bookmarks);
};

const controlAddRecipe = async function (newRecipe) {
  try {
    // show loading spinner
    addRecipeView.renderSpinner();
    // upload data
    await model.uploadRecipe(newRecipe);

    // render recipe
    recipeView.render(model.state.recipe);
    // success message
    addRecipeView.renderMessage();
    // render bookmark view
    bookmarksView.render(model.state.bookmarks);
    // change the ID in the url
    window.history.pushState(null, '', `#${model.state.recipe.id}`);
    // close dialog
    setTimeout(function () {
      addRecipeView._toggleWindow();
    }, MODAL_CLOSE_SEC * 1000);
  } catch (err) {
    console.error(err);
    addRecipeView.renderError(err.message);
  }
};

// create an init function so it is called right at the beginning
const init = function () {
  bookmarksView.addHandlerRender(controlBookmarks);
  recipeView.addHandlerRender(controlRecipe);
  recipeView.addHandlerUpdateServings(controlServings);
  recipeView.addHandlerAddBookmark(controlAddBookmark);
  searchView.addHandlerSearch(controlSearchResults);
  paginationView.addHandlerClick(controlPagination);
  addRecipeView.addHandlerUpload(controlAddRecipe);
};
init();
