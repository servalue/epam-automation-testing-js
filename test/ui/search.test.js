describe('Site search', function () {
  it('should display search panel elements', async function () {
    await browser.url('/');

    const searchButton = await $('//button[contains(@class,"header-search__button")]');

    await searchButton.click();

    const searchInput = await $('//input[@id="new_form_search"]');
    const findButton = await $('//button[contains(@class,"custom-search-button")]');
    const frequentSearches = await $('//ul[@aria-label="Frequent search"]');

    await expect(searchInput).toBeDisplayedInViewport();
    await expect(findButton).toBeDisplayedInViewport();
    await expect(frequentSearches).toBeDisplayedInViewport();
  });

  it('should search using a manually entered keyword', async function () {
    await browser.url('/');

    const searchValue = 'Automation';
    const searchButton = await $('//button[contains(@class,"header-search__button")]');

    await searchButton.click();

    const searchInput = await $('//input[@id="new_form_search"]');
    const findButton = await $('//button[contains(@class,"custom-search-button")]');

    await searchInput.setValue(searchValue);

    await findButton.click();

    await expect(browser).toHaveUrl(
      `https://www.epam.com/search?q=${searchValue}`,
    );

    const searchResults = await $$('//article[@class="search-results__item"]');

    await expect(searchResults).toBeElementsArrayOfSize({ gte: 1 });
  });

  it('should search using a frequent search suggestion', async function () {
    await browser.url('/');

    const searchValue = 'Cloud';
    const searchButton = await $('.header-search__button');

    await searchButton.click();

    const searchOptions = await $$('.frequent-searches__item');
    const cloudOption = searchOptions[1];
    const searchInput = await $('#new_form_search');
    const findButton = await $('.custom-search-button');

    await expect(cloudOption).toHaveText(searchValue);

    await cloudOption.click();

    await expect(searchInput).toHaveValue(searchValue);

    await findButton.click();

    await expect(browser).toHaveUrl(
      `https://www.epam.com/search?q=${searchValue}`,
    );

    const searchResults = await $$('.search-results__item');

    await expect(searchResults).toBeElementsArrayOfSize({ gte: 1 });
  });
});
