import { When, Then } from '@wdio/cucumber-framework';
import menuPage from '../pages/menu.page.js';

When('I click the hamburger menu button', async function () {
  await menuPage.toggleMenu();
});

Then('the navigation menu should be visible', async function () {
  await expect(menuPage.menu).toBeDisplayedInViewport();
});

Then('the navigation menu should not be visible', async function () {
  await expect(menuPage.menu).not.toBeDisplayedInViewport();
});

Then('the navigation menu should display the following items:', async function (dataTable) {
  // Get the expected items from the data table and flatten it to a single array
  const expectedItems = dataTable.raw().flat();
  const menuItems = await menuPage.menuItems;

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

When('I expand the Services menu', async function () {
  await menuPage.expandServices();
});

Then('the Artificial Intelligence link should be visible', async function () {
  await expect(menuPage.aiLink).toBeDisplayed();
});

When('I click the Artificial Intelligence link', async function () {
  await menuPage.clickAiLink();
});

Then('I should be redirected to {string}', async function (expectedUrl) {
  await expect(browser).toHaveUrl(expectedUrl);
});
