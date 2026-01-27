import View from './view';

class PaginationView extends View {
  _parentElement = document.querySelector('.pagination');

  addHandlerClick(handler) {
    this._parentElement.addEventListener('click', function (e) {
      const btn = e.target.closest('.btn--inline');
      if (!btn) return;

      const goToPage = +btn.dataset.goto;
      handler(goToPage);
    });
  }

  _generateButtonMarkup(page, icon) {
    return `
        <button data-goto=${page} class="btn--inline pagination__btn--next">
            <span>Page ${page}</span>
            <svg class="search__icon">
                <use href="src/img/icons.svg#${icon}"></use>
            </svg>
        </button>
      `;
  }

  _generateMarkup() {
    const currentPage = this._data.page;
    const numPages = Math.ceil(
      this._data.results.length / this._data.resultsPerPage
    );
    // page 1, there are other pages
    if (currentPage === 1 && numPages > 1) {
      return this._generateButtonMarkup(currentPage + 1, 'icon-arrow-right');
      //   return `
      //     <button data-goto=${
      //       currentPage + 1
      //     } class="btn--inline pagination__btn--next">
      //         <span>Page ${currentPage + 1}</span>
      //         <svg class="search__icon">
      //             <use href="src/img/icons.svg#icon-arrow-right"></use>
      //         </svg>
      //     </button>
      //   `;
    }
    // last page
    if (currentPage === numPages && numPages > 1) {
      return this._generateButtonMarkup(currentPage - 1, 'icon-arrow-left');
      //   return `
      //     <button data-goto=${
      //       currentPage - 1
      //     } class="btn--inline pagination__btn--prev">
      //         <svg class="search__icon">
      //             <use href="src/img/icons.svg#icon-arrow-left"></use>
      //         </svg>
      //         <span>Page ${currentPage - 1}</span>
      //     </button>
      //   `;
    }
    // other pages
    if (currentPage < numPages) {
      return ` ${this._generateButtonMarkup(
        currentPage + 1,
        'icon-arrow-right'
      )} ${this._generateButtonMarkup(currentPage - 1, 'icon-arrow-left')} `;

      //   return `
      //     <button data-goto=${
      //       currentPage - 1
      //     } class="btn--inline pagination__btn--prev">
      //         <svg class="search__icon">
      //             <use href="src/img/icons.svg#icon-arrow-left"></use>
      //         </svg>
      //         <span>Page ${currentPage - 1}</span>
      //     </button>
      //     <button data-goto=${
      //       currentPage + 1
      //     } class="btn--inline pagination__btn--next">
      //         <span>Page ${currentPage + 1}</span>
      //         <svg class="search__icon">
      //             <use href="src/img/icons.svg#icon-arrow-right"></use>
      //         </svg>
      //     </button>
      //   `;
    }
    // page 1, no other pages
    return '';
  }
}

export default new PaginationView();
