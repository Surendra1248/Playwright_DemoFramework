import { Locator, Page } from '@playwright/test';

export interface CustomerRegistrationData {
    firstName: string;
    lastName: string;
    email: string;
    telephone: string;
    password: string;
}

export class RegisterPage {
    private readonly page: Page;
    // Locators
    private readonly registerHeading: Locator;
    private readonly firstNameField: Locator;
    private readonly lastNameField: Locator;
    private readonly emailField: Locator;
    private readonly telephoneField: Locator;
    private readonly passwordField: Locator;
    private readonly passwordConfirmField: Locator;
    private readonly privacyPolicyCheckbox: Locator;
    private readonly continueButton: Locator;
    private readonly accountCreatedHeading: Locator;

    constructor(page: Page) {
        this.page = page;
        // Initialize locators with CSS selectors
        this.registerHeading = page.getByRole('heading', { name: 'Register Account', exact: true });
        this.firstNameField = page.getByPlaceholder('First Name', { exact: true });
        this.lastNameField = page.getByPlaceholder('Last Name', { exact: true });
        this.emailField = page.getByPlaceholder('E-Mail', { exact: true });
        this.telephoneField = page.getByPlaceholder('Telephone', { exact: true });
        this.passwordField = page.getByPlaceholder('Password', { exact: true });
        this.passwordConfirmField = page.getByPlaceholder('Password Confirm', { exact: true });
        this.privacyPolicyCheckbox = page.getByRole('checkbox');
        this.continueButton = page.getByRole('button', { name: 'Continue', exact: true });
        this.accountCreatedHeading = page.getByRole('heading', {
            name: 'Your Account Has Been Created!',
            exact: true
        });
    }

    /**
     * Checks whether the registration page is displayed.
     * @returns Promise<boolean> - true when the registration heading is visible
     */
    async isRegisterPageExists(): Promise<boolean> {
        return this.registerHeading.isVisible();
    }

    /**
     * Completes and submits the customer registration form.
     * @param customer - Customer details to register
     */
    async completeRegistration(customer: CustomerRegistrationData): Promise<void> {
        await this.firstNameField.fill(customer.firstName);
        await this.lastNameField.fill(customer.lastName);
        await this.emailField.fill(customer.email);
        await this.telephoneField.fill(customer.telephone);
        await this.passwordField.fill(customer.password);
        await this.passwordConfirmField.fill(customer.password);
        await this.privacyPolicyCheckbox.check();
        await this.continueButton.click();
        await this.page.waitForURL(/route=account\/success/);
    }

    /**
     * Checks whether the account-created confirmation is displayed.
     * @returns Promise<boolean> - true when the confirmation heading is visible
     */
    async isAccountCreated(): Promise<boolean> {
        return this.accountCreatedHeading.isVisible();
    }
}
