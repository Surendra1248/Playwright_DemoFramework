import { Locator, Page } from '@playwright/test';

export class HomePage {
    private readonly page: Page;

    // Locators
    private readonly myAccountMenu: Locator;
    private readonly registerLink: Locator;
    private readonly loginLink: Locator;
    private readonly logoutLink: Locator;
    private readonly accountPageLink: Locator;
    private readonly searchField: Locator;
    private readonly shoppingCartLink: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.myAccountMenu = page.getByRole('link', { name: /My Account/ }).first();
        this.registerLink = page.getByRole('link', { name: 'Register', exact: true });
        this.loginLink = page.getByRole('link', { name: 'Login', exact: true });
        this.logoutLink = page.getByRole('link', { name: 'Logout', exact: true });
        this.accountPageLink = page.getByRole('link', { name: 'My Account', exact: true }).first();
        this.searchField = page.getByPlaceholder('Search', { exact: true });
        this.shoppingCartLink = page.getByRole('link', { name: /Shopping Cart/ }).first();
    }

    /**
     * Opens the My Account menu.
     */
    async clickMyAccount(): Promise<void> {
        await this.myAccountMenu.click();
    }

    /**
     * Opens the registration page from the My Account menu.
     */
    async clickRegister(): Promise<void> {
        await this.registerLink.click();
        await this.page.waitForURL(/route=account\/register/);
    }

    /**
     * Opens the login page from the My Account menu.
     */
    async clickLogin(): Promise<void> {
        await this.clickMyAccount();
        await this.loginLink.click();
        await this.page.waitForURL(/route=account\/login/);
    }

    /**
     * Opens the authenticated My Account page from the My Account menu.
     */
    async openMyAccountPage(): Promise<void> {
        await this.clickMyAccount();
        await this.accountPageLink.click();
        await this.page.waitForURL(/route=account\/account/);
    }

    /**
     * Searches for a product using the main search field.
     * @param productName - Product name to search for
     */
    async searchProduct(productName: string): Promise<void> {
        await this.searchField.fill(productName);
        await this.searchField.press('Enter');
        await this.page.waitForURL(/route=product\/search/);
    }

    /**
     * Opens the shopping cart from the header.
     */
    async openShoppingCart(): Promise<void> {
        await this.shoppingCartLink.click();
        await this.page.waitForURL(/route=checkout\/cart/);
    }

    /**
     * Logs out from the authenticated account sidebar.
     */
    async logout(): Promise<void> {
        await this.logoutLink.click();
        await this.page.waitForURL(/route=account\/logout/);
    }
}
