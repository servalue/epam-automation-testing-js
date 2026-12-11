import homePage from './home.page.js';

class MenuPage {
  get menuButton() {
    return $('.hamburger-menu__button');
  }

  get menu() {
    return $('.hamburger-menu__dropdown');
  }

  get menuItems() {
    return $$(
      '.hamburger-menu__link.first-level-link:not(.hidden-underline-node)',
    );
  }

  get servicesToggle() {
    return $('//div[@aria-label="Services"]');
  }

  get aiLink() {
    return $(
      '//nav[@class="hamburger-menu__dropdown"]'
            + '//a[normalize-space()="Artificial Intelligence"]',
    );
  }

  async open() {
    await homePage.open();
  }

  async toggleMenu() {
    await this.menuButton.click();
  }

  async expandServices() {
    // Wait for the services toggle to be clickable before clicking it
    await this.servicesToggle.waitForClickable({ timeout: 10000 });
    await this.servicesToggle.click();
  }

  async clickAiLink() {
    await this.aiLink.click();
  }
}

export default new MenuPage();
