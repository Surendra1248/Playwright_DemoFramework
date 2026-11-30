import { Locator, Page } from '@playwright/test';

export class CartPage {
    // Locators
    private readonly cartHeading: Locator;
    private readonly cartTable: Locator;
    private readonly totalRow: Locator;

    constructor(page: Page) {
        // Initialize locators with CSS selectors
        this.cartHeading = page.getByRole('heading', { name: /^Shopping Cart/ });
        this.cartTable = page.locator('#content table').first();
        this.totalRow = page.locator('#content table').last().getByRole('row').filter({
            hasText: 'Total:'
        });
    }

    /**
     * Checks whether the shopping cart page is displayed.
     * @returns Promise<boolean> - true when the cart heading is visible
     */
    async isCartPageExists(): Promise<boolean> {
        return this.cartHeading.isVisible();
    }

    /**
     * Checks whether a product is present in the cart.
     * @param productName - Product name to find
     * @returns Promise<boolean> - true when the product row is visible
     */
    async hasProduct(productName: string): Promise<boolean> {
        return this.cartTable.getByText(productName, { exact: true }).first().isVisible();
    }

    /**
     * Reads the quantity currently displayed for a product.
     * @returns Promise<string> - Quantity value
     */
    async getQuantity(): Promise<string> {
        return await this.cartTable.getByRole('textbox').inputValue();
    }

    /**
     * Reads the cart unit price for the product.
     * @returns Promise<string> - Unit price text
     */
    async getUnitPrice(): Promise<string> {
        const productRow = this.cartTable.getByRole('row').filter({ hasText: 'MacBook' });
        return (await productRow.getByRole('cell').nth(4).textContent())?.trim() ?? '';
    }

    /**
     * Reads the applicable cart total.
     * @returns Promise<string> - Cart total text
     */
    async getTotalPrice(): Promise<string> {
        return (await this.totalRow.getByRole('cell').last().textContent())?.trim() ?? '';
    }
}
