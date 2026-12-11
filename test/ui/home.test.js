import homePage from '../pages/home.page.js';

describe('Home Page', function () {
  it('should display the correct URL and page title', async function () {
    await homePage.open();

    const url = await homePage.getUrl();
    const title = await homePage.getTitle();

    expect(url).toBe('https://www.epam.com/');
    expect(title.trim()).toBe('EPAM | Software Engineering & Product Development Services');
  });

  it('should display the main header elements', async function () {
    await homePage.open();

    const logo = await homePage.logo;
    const searchButton = await homePage.searchButton;
    const menuButton = await homePage.menuButton;

    await expect(logo).toBeDisplayed();
    await expect(searchButton).toBeDisplayed();
    await expect(menuButton).toBeDisplayed();
  });

  it('should display the main slider', async function () {
    await homePage.open();

    const slider = await homePage.slider;

    await expect(slider).toBeDisplayed();
  });
});
