// will not create any instance of this class, only use as a parent class to other child views
export default class View {
  _data;
  render(data, render = true) {
    if (data.length === 0) {
      return this.renderError();
    }

    this._data = data;
    const markup = this._generateMarkup();

    if (!render) return markup;

    this._clear();
    this._parentElement.insertAdjacentHTML('afterbegin', markup);
  }

  // create new markup but do not render it, instead generates the markup and compare the new html
  // with the current one. Then changes only text and attributes that have changes from the old version
  update(data) {
    // if (data.length === 0) {
    //   return this.renderError();
    // }

    this._data = data;
    const newMarkup = this._generateMarkup();
    // convert the markup string to DOM element (virtual DOM, it does not live on the page, but in the memory)
    const newDOM = document.createRange().createContextualFragment(newMarkup);
    // use the DOM as if it was real on the page
    // selects all the newDOM elements:
    const newElements = Array.from(newDOM.querySelectorAll('*'));
    // get all the current elements in the page
    const curElements = Array.from(this._parentElement.querySelectorAll('*'));
    // loop through both arrays
    // compares the contents from each nodes
    newElements.forEach((newEl, i) => {
      const curEl = curElements[i];
      // updates changed text
      if (
        !newEl.isEqualNode(curEl) &&
        newEl.firstChild?.nodeValue.trim() !== ''
      ) {
        curEl.textContent = newEl.textContent;
      }
      // update changed attributes
      // replace the current attributes with new ones coming from the newElements
      if (!newEl.isEqualNode(curEl)) {
        Array.from(newEl.attributes).forEach(attr => {
          curEl.setAttribute(attr.name, attr.value);
        });
      }
    });
  }

  _clear() {
    this._parentElement.innerHTML = '';
  }

  renderSpinner() {
    const markup = ` 
        <div class="spinner">
            <svg>
            <use href="src/img/icons.svg#icon-loader"></use>
            </svg>
        </div>
        `;
    this._clear();
    this._parentElement.insertAdjacentHTML('afterbegin', markup);
  }

  renderMessage(message = this._message) {
    const markup = `
    <div class="message">
        <div>
            <svg>
            <use href="src/img/icons.svg#icon-smile"></use>
            </svg>
        </div>
        <p>${message}</p>
    </div> `;

    this._clear();
    this._parentElement.insertAdjacentHTML('afterbegin', markup);
  }

  renderError(message = this._errorMessage) {
    const markup = `
    <div class="error">
        <div>
            <svg>
            <use href="src/img/icons.svg#icon-alert-triangle"></use>
            </svg>
        </div>
        <p>${message}</p>
    </div> `;

    this._clear();
    this._parentElement.insertAdjacentHTML('afterbegin', markup);
  }
}
