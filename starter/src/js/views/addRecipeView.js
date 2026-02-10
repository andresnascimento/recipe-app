import View from './view';

class AddRecipeView extends View {
  _parentElement = document.querySelector('.upload');
  _window = document.querySelector('.add-recipe-window');
  _overlay = document.querySelector('.overlay');
  _btnOpen = document.querySelector('.nav__btn--add-recipe');
  _btnClose = document.querySelector('.btn--close-modal');

  //the controller does not need to be included in order to show the window
  // so there is no need to add this handler in the controller file.
  // only to import this file on the controller
  constructor() {
    super(); //because it is a child class, only after that you can use the this keyword
    this._addHandlerShowWindow();
  }

  _addHandlerShowWindow() {
    this._btnOpen.addEventListener('click', function () {
      this._overlay.classList.toggle('hidden');
      this._window.classList.toggle('hidden');
    });
  }

  _generateMarkup() {}
}

export default new AddRecipeView();
