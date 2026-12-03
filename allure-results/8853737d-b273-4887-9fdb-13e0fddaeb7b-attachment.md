# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: web\tutorials-ninja-web.spec.ts >> Add product to cart @master @sanity @regression @web
- Location: tests\web\tutorials-ninja-web.spec.ts:111:1

# Error details

```
Error: locator.isVisible: Error: strict mode violation: locator('#content table').first().getByRole('link', { name: 'MacBook', exact: true }) resolved to 2 elements:
    1) <a href="https://tutorialsninja.com/demo/index.php?route=product/product&product_id=43">…</a> aka getByRole('link', { name: 'MacBook' }).first()
    2) <a href="https://tutorialsninja.com/demo/index.php?route=product/product&product_id=43">MacBook</a> aka locator('#content').getByText('MacBook')

Call log:
    - checking visibility of locator('#content table').first().getByRole('link', { name: 'MacBook', exact: true })

```

# Test source

```ts
  1  | import { Locator, Page } from '@playwright/test';
  2  | 
  3  | export class CartPage {
  4  |     // Locators
  5  |     private readonly cartHeading: Locator;
  6  |     private readonly cartTable: Locator;
  7  |     private readonly totalRow: Locator;
  8  | 
  9  |     constructor(page: Page) {
  10 |         // Initialize locators with CSS selectors
  11 |         this.cartHeading = page.getByRole('heading', { name: /^Shopping Cart/ });
  12 |         this.cartTable = page.locator('#content table').first();
  13 |         this.totalRow = page.locator('#content table').last().getByRole('row').filter({
  14 |             hasText: 'Total:'
  15 |         });
  16 |     }
  17 | 
  18 |     /**
  19 |      * Checks whether the shopping cart page is displayed.
  20 |      * @returns Promise<boolean> - true when the cart heading is visible
  21 |      */
  22 |     async isCartPageExists(): Promise<boolean> {
  23 |         return this.cartHeading.isVisible();
  24 |     }
  25 | 
  26 |     /**
  27 |      * Checks whether a product is present in the cart.
  28 |      * @param productName - Product name to find
  29 |      * @returns Promise<boolean> - true when the product row is visible
  30 |      */
  31 |     async hasProduct(productName: string): Promise<boolean> {
> 32 |         return this.cartTable.getByRole('link', { name: productName, exact: true }).isVisible();
     |                                                                                     ^ Error: locator.isVisible: Error: strict mode violation: locator('#content table').first().getByRole('link', { name: 'MacBook', exact: true }) resolved to 2 elements:
  33 |     }
  34 | 
  35 |     /**
  36 |      * Reads the quantity currently displayed for a product.
  37 |      * @returns Promise<string> - Quantity value
  38 |      */
  39 |     async getQuantity(): Promise<string> {
  40 |         return await this.cartTable.getByRole('textbox').inputValue();
  41 |     }
  42 | 
  43 |     /**
  44 |      * Reads the cart unit price for the product.
  45 |      * @returns Promise<string> - Unit price text
  46 |      */
  47 |     async getUnitPrice(): Promise<string> {
  48 |         const productRow = this.cartTable.getByRole('row').filter({ hasText: 'MacBook' });
  49 |         return (await productRow.getByRole('cell').nth(4).textContent())?.trim() ?? '';
  50 |     }
  51 | 
  52 |     /**
  53 |      * Reads the applicable cart total.
  54 |      * @returns Promise<string> - Cart total text
  55 |      */
  56 |     async getTotalPrice(): Promise<string> {
  57 |         return (await this.totalRow.getByRole('cell').last().textContent())?.trim() ?? '';
  58 |     }
  59 | }
  60 | 
```