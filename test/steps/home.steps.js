import { Given, Then } from '@wdio/cucumber-framework';
import homePage from '../pages/home.page.js';

Given('I open the EPAM home page', async function () {
  await homePage.open();
});

Then('the page URL should be {string}', async function (expectedUrl) {
  const url = await homePage.getUrl();

  expect(url).toBe(expectedUrl);
});

Then('the page title should be {string}', async function (expectedTitle) {
  const title = await homePage.getTitle();

  expect(title.trim()).toBe(expectedTitle);
});

Then('the header logo should be visible', async function () {
  await expect(homePage.logo).toBeDisplayed();
});

Then('the search button should be visible', async function () {
  await expect(homePage.searchButton).toBeDisplayed();
});

Then('the menu button should be visible', async function () {
  await expect(homePage.menuButton).toBeDisplayed();
});

Then('the main slider should be visible', async function () {
  await expect(homePage.slider).toBeDisplayed();
});
