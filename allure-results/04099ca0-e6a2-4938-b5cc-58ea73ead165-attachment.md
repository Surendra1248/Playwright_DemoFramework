# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: web\tutorials-ninja-web.spec.ts >> End-to-end shopping journey @master @sanity @regression @web @end-to-end
- Location: tests\web\tutorials-ninja-web.spec.ts:143:1

# Error details

```
TypeError: Cannot read properties of undefined (reading 'waitForURL')
```

# Test source

```ts
  1  | import { Locator, Page } from '@playwright/test';
  2  | 
  3  | export interface CustomerRegistrationData {
  4  |     firstName: string;
  5  |     lastName: string;
  6  |     email: string;
  7  |     telephone: string;
  8  |     password: string;
  9  | }
  10 | 
  11 | export class RegisterPage {
  12 |     // Locators
  13 |     private readonly registerHeading: Locator;
  14 |     private readonly firstNameField: Locator;
  15 |     private readonly lastNameField: Locator;
  16 |     private readonly emailField: Locator;
  17 |     private readonly telephoneField: Locator;
  18 |     private readonly passwordField: Locator;
  19 |     private readonly passwordConfirmField: Locator;
  20 |     private readonly privacyPolicyCheckbox: Locator;
  21 |     private readonly continueButton: Locator;
  22 |     private readonly accountCreatedHeading: Locator;
  23 | 
  24 |     constructor(page: Page) {
  25 |         // Initialize locators with CSS selectors
  26 |         this.registerHeading = page.getByRole('heading', { name: 'Register Account', exact: true });
  27 |         this.firstNameField = page.getByPlaceholder('First Name', { exact: true });
  28 |         this.lastNameField = page.getByPlaceholder('Last Name', { exact: true });
  29 |         this.emailField = page.getByPlaceholder('E-Mail', { exact: true });
  30 |         this.telephoneField = page.getByPlaceholder('Telephone', { exact: true });
  31 |         this.passwordField = page.getByPlaceholder('Password', { exact: true });
  32 |         this.passwordConfirmField = page.getByPlaceholder('Password Confirm', { exact: true });
  33 |         this.privacyPolicyCheckbox = page.getByRole('checkbox');
  34 |         this.continueButton = page.getByRole('button', { name: 'Continue', exact: true });
  35 |         this.accountCreatedHeading = page.getByRole('heading', {
  36 |             name: 'Your Account Has Been Created!',
  37 |             exact: true
  38 |         });
  39 |     }
  40 | 
  41 |     /**
  42 |      * Checks whether the registration page is displayed.
  43 |      * @returns Promise<boolean> - true when the registration heading is visible
  44 |      */
  45 |     async isRegisterPageExists(): Promise<boolean> {
  46 |         return this.registerHeading.isVisible();
  47 |     }
  48 | 
  49 |     /**
  50 |      * Completes and submits the customer registration form.
  51 |      * @param customer - Customer details to register
  52 |      */
  53 |     async completeRegistration(customer: CustomerRegistrationData): Promise<void> {
  54 |         await this.firstNameField.fill(customer.firstName);
  55 |         await this.lastNameField.fill(customer.lastName);
  56 |         await this.emailField.fill(customer.email);
  57 |         await this.telephoneField.fill(customer.telephone);
  58 |         await this.passwordField.fill(customer.password);
  59 |         await this.passwordConfirmField.fill(customer.password);
  60 |         await this.privacyPolicyCheckbox.check();
  61 |         await this.continueButton.click();
> 62 |         await this.page.waitForURL(/route=account\/success/);
     |                         ^ TypeError: Cannot read properties of undefined (reading 'waitForURL')
  63 |     }
  64 | 
  65 |     /**
  66 |      * Checks whether the account-created confirmation is displayed.
  67 |      * @returns Promise<boolean> - true when the confirmation heading is visible
  68 |      */
  69 |     async isAccountCreated(): Promise<boolean> {
  70 |         return this.accountCreatedHeading.isVisible();
  71 |     }
  72 | }
  73 | 
```