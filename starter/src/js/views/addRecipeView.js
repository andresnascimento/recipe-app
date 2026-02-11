import View from './view';

class AddRecipeView extends View {
  _parentElement = document.querySelector('.upload');
  _window = document.querySelector('.add-recipe-window');
  _overlay = document.querySelector('.overlay');
  _btnOpen = document.querySelector('.nav__btn--add-recipe');
  _btnClose = document.querySelector('.btn--close-modal');
  _message = 'Recipe was successfully uploaded!';

  //the controller does not need to be included in order to show the window
  // so there is no need to add this handler in the controller file.
  // only to import this file on the controller
  constructor() {
    super(); //because it is a child class, only after that you can use the this keyword
    this._addHandlerShowWindow();
    this._addHandlerHideWindow();
  }

  // create a method to pass on the handler so you can bind() the this keyword and point it to the current object
  _toggleWindow() {
    this._overlay.classList.toggle('hidden');
    this._window.classList.toggle('hidden');
  }

  _addHandlerShowWindow() {
    this._btnOpen.addEventListener('click', this._toggleWindow.bind(this));
  }

  _addHandlerHideWindow() {
    this._btnClose.addEventListener('click', this._toggleWindow.bind(this));
    this._overlay.addEventListener('click', this._toggleWindow.bind(this));
  }

  addHandlerUpload(handler) {
    this._parentElement.addEventListener('submit', function (e) {
      e.preventDefault();
      // the this keyword refers to the _parentElement witch is the form
      const dataArr = [...new FormData(this)]; // returns an array with all the fields and values
      const data = Object.fromEntries(dataArr);
      handler(data);
    });
  }

  _generateMarkup() {}
}

export default new AddRecipeView();
