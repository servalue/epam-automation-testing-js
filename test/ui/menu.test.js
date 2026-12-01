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
        const actualItems = [];
        const menuButton = await $('.hamburger-menu__button');

        await menuButton.click();

        const menuItems = await $$('.hamburger-menu__link.first-level-link:not(.hidden-underline-node)');

        // Check that all expected list items are displayed and collect their text.
        for (const item of menuItems) {
            await expect(item).toBeDisplayedInViewport();

            const text = await item.getText();
            actualItems.push(text);
        }

        expect(actualItems).toEqual(expectedItems);
    });

    it('should navigate from menu to the Artificial Intelligence page', async function () {
        await browser.url('/');

        const menuButton = await $('.hamburger-menu__button');

        await menuButton.click();

        const servicesToggle = await $('//div[@aria-label="Services"]');

        // Wait for the menu opening animation to finish before clicking.
        await servicesToggle.waitForClickable({ timeout: 10000 });
        await servicesToggle.click();

        const aiLink = await $('//nav[@class="hamburger-menu__dropdown"]//a[normalize-space()="Artificial Intelligence"]');

        await expect(aiLink).toBeDisplayed();

        await aiLink.click();

        await expect(browser).toHaveUrl(
            'https://www.epam.com/services/artificial-intelligence',
        );
    });
});