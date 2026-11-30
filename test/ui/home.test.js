describe('Home Page', function () {
  it('should display the correct URL and page title', async function () {
    await browser.url('/');

    const url = await browser.getUrl();
    const title = await browser.getTitle();

    expect(url).toBe('https://www.epam.com/');
    expect(title.trim()).toBe('EPAM | Software Engineering & Product Development Services');
  });

  it('should display the main header elements', async function () {
    await browser.url('/');

    const logo = await $('//a[@class="header__logo-link"]');
    const searchButton = await $('//button[contains(@class, "header-search__button")]');
    const menuButton = await $('//button[@class="hamburger-menu__button"]');

    await expect(logo).toBeDisplayed();
    await expect(searchButton).toBeDisplayed();
    await expect(menuButton).toBeDisplayed();
  });

  it('should display the main slider', async function () {
    await browser.url('/');

    const slider = await $('.slider-ui-23[data-autorotation="true"]');

    await expect(slider).toBeDisplayed();
  });
});
