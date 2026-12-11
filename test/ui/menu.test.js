import menuPage from '../pages/menu.page.js';

describe('Navigation menu', function () {
  it('should open and close the hamburger menu', async function () {
    await menuPage.open();

    const menu = await menuPage.menu;

    await expect(menu).not.toBeDisplayedInViewport();

    await menuPage.toggleMenu();

    await expect(menu).toBeDisplayedInViewport();

    await menuPage.toggleMenu();

    await expect(menu).not.toBeDisplayedInViewport();
  });

  it('should display all main navigation menu items', async function () {
    await menuPage.open();

    const expectedItems = ['Services', 'Industries', 'Insights', 'About', 'Careers'];

    await menuPage.toggleMenu();

    const menuItems = await menuPage.menuItems;
    // Check that the number of menu items matches the expected number of categories.
    await expect(menuItems).toBeElementsArrayOfSize(expectedItems.length);

    // Check each menu item in parallel and compare its text with the expected item.
    await menuItems.map(async (item, index) => {
      await expect(item).toBeDisplayedInViewport();
      await expect(item).toHaveText(expectedItems[index]);
    });
  });

  it('should navigate from menu to the Artificial Intelligence page', async function () {
    await menuPage.open();

    await menuPage.toggleMenu();
    await menuPage.expandServices();

    await expect(menuPage.aiLink).toBeDisplayed();

    const aiLink = await menuPage.aiLink;

    await expect(aiLink).toBeDisplayed();

    await menuPage.clickAiLink();

    await expect(browser).toHaveUrl(
      'https://www.epam.com/services/artificial-intelligence',
    );
  });
});
