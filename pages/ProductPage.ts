import { Locator, Page } from '@playwright/test';

export class ProductPage {
    private readonly page: Page;

    // Locators
    private readonly productHeading: Locator;
    private readonly quantityField: Locator;
    private readonly addToCartButton: Locator;
    private readonly successAlert: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.productHeading = page.locator('#content h1');
        this.quantityField = page.getByRole('textbox', { name: 'Qty', exact: true });
        this.addToCartButton = page.getByRole('button', { name: 'Add to Cart', exact: true });
        this.successAlert = page.locator('.alert-success');
    }

    /**
     * Checks whether the product details page is displayed.
     * @returns Promise<boolean> - true when the product heading is visible
     */
    async isProductPageExists(): Promise<boolean> {
        return this.productHeading.isVisible();
    }

    /**
     * Reads the product name.
     * @returns Promise<string> - Product name
     */
    async getProductName(): Promise<string> {
        return (await this.productHeading.textContent())?.trim() ?? '';
    }

    /**
     * Sets quantity and adds the product to the cart.
     * @param quantity - Requested product quantity
     */
    async addToCart(quantity: string): Promise<void> {
        await this.quantityField.fill(quantity);
        await this.addToCartButton.click();
        await this.successAlert.waitFor({ state: 'visible' });
    }

    /**
     * Checks whether the product-added success message is visible.
     * @returns Promise<boolean> - true when the success alert is visible
     */
    async isSuccessMessageVisible(): Promise<boolean> {
        return this.successAlert.isVisible();
    }

    /**
     * Reads the product-added success message.
     * @returns Promise<string> - Success message
     */
    async getSuccessMessage(): Promise<string> {
        return (await this.successAlert.textContent())?.trim() ?? '';
    }
}
