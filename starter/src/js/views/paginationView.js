import View from './view';

class PaginationView extends View {
  _parentElement = document.querySelector('.pagination');
  _generateMarkup() {
    // const numPages = this._data.results.length / this._data.resultsPerPage;
    //console.log(this._data.results.length);
    //console.log(this._data.resultsPerPage);
    // page 1, there are other pages
    // page 1, no other pages
    // last page
    // other pages
  }
}

export default new PaginationView();
