describe('Navigation menu', function () {
  it('should open and close the hamburger menu', async function () {
    await browser.url('/');

    const menuButton = await $('.hamburger-menu__button');
    const menu = await $('.hamburger-menu__dropdown');

    await expect(menu).not.toBeDisplayedInViewport();

    await menuButton.click();

    await expect(menu).toBeDisplayedInViewport();

    await menuButton.click();

    await expect(menu).not.toBeDisplayedInViewport();
  });

  it('should display all main navigation menu items', async function () {
    await browser.url('/');

    const expectedItems = ['Services', 'Industries', 'Insights', 'About', 'Careers'];
    const menuButton = await $('.hamburger-menu__button');

    await menuButton.click();

    const menuItems = await $$(
      '.hamburger-menu__link.first-level-link:not(.hidden-underline-node)',
    );
    // Check that the number of menu items matches the expected number
    await expect(menuItems).toBeElementsArrayOfSize(expectedItems.length);

    // Check each menu item in parallel and compare its text with the expected item.
    await Promise.all(
      menuItems.map(async (item, index) => {
        await expect(item).toBeDisplayedInViewport();
        await expect(item).toHaveText(expectedItems[index]);
      }),
    );
  });

  it('should navigate from menu to the Artificial Intelligence page', async function () {
    await browser.url('/');

    const menuButton = await $('.hamburger-menu__button');

    await menuButton.click();

    const servicesToggle = await $('//div[@aria-label="Services"]');

    // Wait for the menu opening animation to finish before clicking.
    await servicesToggle.waitForClickable({ timeout: 10000 });
    await servicesToggle.click();

    const aiLink = await $(
      '//nav[@class="hamburger-menu__dropdown"]'
      + '//a[normalize-space()="Artificial Intelligence"]',
    );

    await expect(aiLink).toBeDisplayed();

    await aiLink.click();

    await expect(browser).toHaveUrl(
      'https://www.epam.com/services/artificial-intelligence',
    );
  });
});
