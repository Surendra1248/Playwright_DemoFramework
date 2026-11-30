import { Locator, Page } from '@playwright/test';

export class SearchPage {
    private readonly page: Page;

    // Locators
    private readonly searchHeading: Locator;
    private readonly productLinks: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.searchHeading = page.getByRole('heading', { name: /^Search - / });
        this.productLinks = page.locator('#content .product-thumb h4 a');
    }

    /**
     * Checks whether the search results page is displayed.
     * @returns Promise<boolean> - true when the search heading is visible
     */
    async isSearchPageExists(): Promise<boolean> {
        return this.searchHeading.isVisible();
    }

    /**
     * Checks whether a product name appears in the search results.
     * @param productName - Product name to find
     * @returns Promise<boolean> - true when a matching product link is visible
     */
    async hasProduct(productName: string): Promise<boolean> {
        return this.productLinks.getByText(productName, { exact: true }).first().isVisible();
    }

    /**
     * Opens a product from the search results.
     * @param productName - Product name to open
     */
    async openProduct(productName: string): Promise<void> {
        await this.productLinks.getByText(productName, { exact: true }).first().click();
        await this.page.waitForURL(/route=product\/product/);
    }
}
