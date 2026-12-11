import { When, Then } from '@wdio/cucumber-framework';
import searchPage from '../pages/search.page.js';

When('I open the search panel', async function () {
    await searchPage.openSearch();
});

Then('the search input should be visible', async function () {
    await expect(searchPage.searchInput).toBeDisplayedInViewport();
});

Then('the find button should be visible', async function () {
    await expect(searchPage.findButton).toBeDisplayedInViewport();
});

Then('the frequent searches should be visible', async function () {
    await expect(searchPage.frequentSearches).toBeDisplayedInViewport();
});

When('I enter {string} into the search field', async function (searchValue) {
    await searchPage.enterSearchValue(searchValue);
});

When('I submit the search', async function () {
    await searchPage.submitSearch();
});

Then('at least one search result should be displayed', async function () {
    const searchResults = await searchPage.searchResults;

    await expect(searchResults).toBeElementsArrayOfSize({ gte: 1 });
});

When('I open the search panel for frequent searches', async function () {
    await searchPage.openSearchCss();
});

Then(
    'the frequent search option at index {int} should have text {string}',
    async function (index, expectedText) {
        const searchOption = await searchPage.getSearchOption(index);

        await expect(searchOption).toHaveText(expectedText);
    },
);

When('I select the frequent search option at index {int}', async function (index) {
    await searchPage.selectSearchOption(index);
});

Then('the search input should have value {string}', async function (expectedValue) {
    await expect(searchPage.searchInputCss).toHaveValue(expectedValue);
});

When('I submit the frequent search', async function () {
    await searchPage.submitSearchCss();
});

Then('at least one frequent search result should be displayed', async function () {
    const searchResults = await searchPage.searchResultsCss;

    await expect(searchResults).toBeElementsArrayOfSize({ gte: 1 });
});