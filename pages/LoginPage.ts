import { Locator, Page } from '@playwright/test';

export class LoginPage {
    private readonly page: Page;

    // Locators
    private readonly returningCustomerHeading: Locator;
    private readonly emailField: Locator;
    private readonly passwordField: Locator;
    private readonly loginButton: Locator;
    private readonly warningMessage: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.returningCustomerHeading = page.getByRole('heading', {
            name: 'Returning Customer',
            exact: true
        });
        this.emailField = page.getByRole('textbox', { name: 'E-Mail Address', exact: true });
        this.passwordField = page.getByRole('textbox', { name: 'Password', exact: true });
        this.loginButton = page.getByRole('button', { name: 'Login', exact: true });
        this.warningMessage = page.locator('.alert.alert-danger');
    }

    /**
     * Checks whether the login page is displayed.
     * @returns Promise<boolean> - true when the Returning Customer section is visible
     */
    async isLoginPageExists(): Promise<boolean> {
        return this.returningCustomerHeading.isVisible();
    }

    /**
     * Logs in with the supplied credentials.
     * @param email - Customer email address
     * @param password - Customer password
     */
    async login(email: string, password: string): Promise<void> {
        await this.emailField.fill(email.trim() ? email : '');
        await this.passwordField.fill(password.trim() ? password : '');
        await this.loginButton.click();
    }

    /**
     * Checks whether the invalid-login warning is visible.
     * @returns Promise<boolean> - true when the warning alert is visible
     */
    async isWarningMessageVisible(): Promise<boolean> {
        return this.warningMessage.isVisible();
    }

    /**
     * Reads the login warning text.
     * @returns Promise<string> - Warning text
     */
    async getWarningMessage(): Promise<string> {
        return (await this.warningMessage.textContent())?.trim() ?? '';
    }
}
