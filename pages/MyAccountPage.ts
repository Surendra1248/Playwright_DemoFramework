import { Locator, Page } from '@playwright/test';

export class MyAccountPage {
    // Locators
    private readonly accountHeading: Locator;

    constructor(page: Page) {
        // Initialize locators with CSS selectors
        this.accountHeading = page.locator('#content').getByRole('heading', {
            name: 'My Account',
            exact: true
        });
    }

    /**
     * Checks whether the authenticated My Account page is displayed.
     * @returns Promise<boolean> - true when the account heading is visible
     */
    async isMyAccountPageExists(): Promise<boolean> {
        return this.accountHeading.isVisible();
    }
}
