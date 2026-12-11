import homePage from './home.page.js';

class SearchPage {
  get searchButton() {
    return $('//button[contains(@class,"header-search__button")]');
  }

  get searchInput() {
    return $('//input[@id="new_form_search"]');
  }

  get findButton() {
    return $('//button[contains(@class,"custom-search-button")]');
  }

  get frequentSearches() {
    return $('//ul[@aria-label="Frequent search"]');
  }

  get searchResults() {
    return $$('//article[@class="search-results__item"]');
  }

  get searchButtonCss() {
    return $('.header-search__button');
  }

  get searchInputCss() {
    return $('#new_form_search');
  }

  get findButtonCss() {
    return $('.custom-search-button');
  }

  get searchOptions() {
    return $$('.frequent-searches__item');
  }

  get searchResultsCss() {
    return $$('.search-results__item');
  }

  async open() {
    await homePage.open();
  }

  async openSearch() {
    await this.searchButton.click();
  }

  async openSearchCss() {
    await this.searchButtonCss.click();
  }

  async enterSearchValue(value) {
    await this.searchInput.setValue(value);
  }

  async submitSearch() {
    await this.findButton.click();
  }

  async submitSearchCss() {
    await this.findButtonCss.click();
  }

  async getSearchOption(index) {
    const searchOptions = await this.searchOptions;

    return searchOptions[index];
  }

  async selectSearchOption(index) {
    const searchOption = await this.getSearchOption(index);

    await searchOption.click();
  }
}

export default new SearchPage();
