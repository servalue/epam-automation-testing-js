class HomePage {
  get logo() {
    return $('//a[@class="header__logo-link"]');
  }

  get searchButton() {
    return $('//button[contains(@class, "header-search__button")]');
  }

  get menuButton() {
    return $('//button[@class="hamburger-menu__button"]');
  }

  get slider() {
    return $('.slider-ui-23[data-autorotation="true"]');
  }

  async open() {
    await browser.url('/');
  }

  async getUrl() {
    return browser.getUrl();
  }

  async getTitle() {
    return browser.getTitle();
  }
}

export default new HomePage();
