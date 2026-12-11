import searchPage from '../pages/search.page.js';

describe('Site search', function () {
  it('should display search panel elements', async function () {
    await searchPage.open();

    await searchPage.openSearch();

    const searchInput = await searchPage.searchInput;
    const findButton = await searchPage.findButton;
    const frequentSearches = await searchPage.frequentSearches;

    await expect(searchInput).toBeDisplayedInViewport();
    await expect(findButton).toBeDisplayedInViewport();
    await expect(frequentSearches).toBeDisplayedInViewport();
  });

  it('should search using a manually entered keyword', async function () {
    await searchPage.open();

    const searchValue = 'Automation';

    await searchPage.openSearch();
    await searchPage.enterSearchValue(searchValue);
    await searchPage.submitSearch();

    await expect(browser).toHaveUrl(
      `https://www.epam.com/search?q=${searchValue}`,
    );

    const searchResults = await searchPage.searchResults;

    await expect(searchResults).toBeElementsArrayOfSize({ gte: 1 });
  });

  it('should search using a frequent search suggestion', async function () {
    await searchPage.open();

    const searchValue = 'Cloud';

    await searchPage.openSearchCss();

    const cloudOption = await searchPage.getSearchOption(1);

    await expect(cloudOption).toHaveText(searchValue);

    await searchPage.selectSearchOption(1);

    const searchInput = await searchPage.searchInputCss;

    await expect(searchInput).toHaveValue(searchValue);

    await searchPage.submitSearchCss();

    await expect(browser).toHaveUrl(
      `https://www.epam.com/search?q=${searchValue}`,
    );

    const searchResults = await searchPage.searchResultsCss;

    await expect(searchResults).toBeElementsArrayOfSize({ gte: 1 });
  });
});
