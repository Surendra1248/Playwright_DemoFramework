/**
 * Test Case: TutorialsNinja web shopping flows
 *
 * Tags: @master @sanity @regression @web @datadriven @end-to-end
 */

import path from 'path';
import { test, expect } from '../../fixtures/pageFixtures';
import { RandomDataUtil } from '../../utils/dataGenerator';
import { DataProvider } from '../../utils/DataReader';
import { Helper } from '../../utils/helper';

interface LoginData {
    testName: string;
    email: string;
    password: string;
    expected: 'success' | 'failure';
}

test('Valid customer login @master @sanity @regression @web', async ({
    homePage,
    loginPage,
    myAccountPage
}) => {
    const { email, password } = Helper.getLoginDetails();

    await test.step('1) Navigate to the login page', async () => {
        await homePage.clickLogin();
        expect(await loginPage.isLoginPageExists()).toBeTruthy();
    });

    await test.step('2) Submit valid customer credentials', async () => {
        await loginPage.login(email, password);
        expect(await myAccountPage.isMyAccountPageExists()).toBeTruthy();
    });

    await test.step('3) Verify the authenticated account area', async () => {
        expect(await myAccountPage.isMyAccountPageExists()).toBeTruthy();
    });

    console.log('✅ Valid customer login completed successfully.');
});

test('Invalid customer login @master @sanity @regression @web', async ({
    homePage,
    loginPage
}) => {
    await test.step('1) Navigate to the login page', async () => {
        await homePage.clickLogin();
        expect(await loginPage.isLoginPageExists()).toBeTruthy();
    });

    await test.step('2) Submit invalid customer credentials', async () => {
        await loginPage.login('abcxyz@xyz.com', 'abcxyz');
    });

    await test.step('3) Verify authentication is rejected', async () => {
        expect(await loginPage.isWarningMessageVisible()).toBeTruthy();
        expect(await loginPage.getWarningMessage()).toContain(
            'Warning: No match for E-Mail Address and/or Password.'
        );
    });

    console.log('✅ Invalid login warning was displayed correctly.');
});

test('Customer logout @master @sanity @regression @web', async ({
    homePage,
    loginPage,
    myAccountPage,
    logoutPage
}) => {
    const { email, password } = Helper.getLoginDetails();

    await test.step('1) Log in with valid credentials', async () => {
        await homePage.clickLogin();
        await loginPage.login(email, password);
        expect(await myAccountPage.isMyAccountPageExists()).toBeTruthy();
    });

    await test.step('2) Navigate to the logout option', async () => {
        await homePage.logout();
        expect(await logoutPage.isLogoutPageExists()).toBeTruthy();
    });

    await test.step('3) Continue and verify logout', async () => {
        await logoutPage.clickContinue();
    });

    console.log('✅ Customer logout completed successfully.');
});

test('Product search @master @sanity @regression @web', async ({
    homePage,
    searchPage
}) => {
    const productName = 'MacBook';

    await test.step('1) Search for a known product', async () => {
        await homePage.searchProduct(productName);
    });

    await test.step('2) Verify the search results page and product', async () => {
        expect(await searchPage.isSearchPageExists()).toBeTruthy();
        expect(await searchPage.hasProduct(productName)).toBeTruthy();
    });

    console.log('✅ Product search returned the expected product.');
});

test('Add product to cart @master @sanity @regression @web', async ({
    homePage,
    searchPage,
    productPage,
    cartPage
}) => {
    const { productName, productQuantity } = Helper.getProductDetails();

    await test.step('1) Search for and open the product', async () => {
        await homePage.searchProduct(productName);
        expect(await searchPage.isSearchPageExists()).toBeTruthy();
        await searchPage.openProduct(productName);
        expect(await productPage.isProductPageExists()).toBeTruthy();
        expect(await productPage.getProductName()).toBe(productName);
    });

    await test.step('2) Set quantity and add the product to cart', async () => {
        await productPage.addToCart(productQuantity);
        expect(await productPage.isSuccessMessageVisible()).toBeTruthy();
        expect(await productPage.getSuccessMessage()).toContain(productName);
    });

    await test.step('3) Verify the product and quantity in the cart', async () => {
        await homePage.openShoppingCart();
        expect(await cartPage.isCartPageExists()).toBeTruthy();
        expect(await cartPage.hasProduct(productName)).toBeTruthy();
        expect(await cartPage.getQuantity()).toBe(productQuantity);
    });

    console.log('✅ Product was added to the cart with the requested quantity.');
});

test('End-to-end shopping journey @master @sanity @regression @web @end-to-end', async ({
    homePage,
    registerPage,
    loginPage,
    myAccountPage,
    logoutPage,
    searchPage,
    productPage,
    cartPage
}) => {
    const customer = {
        firstName: RandomDataUtil.getFirstName(),
        lastName: RandomDataUtil.getLastName(),
        email: RandomDataUtil.getUniqueEmail(),
        telephone: RandomDataUtil.getPhoneNumber(),
        password: RandomDataUtil.getPassword(12)
    };
    const { productName, productQuantity, totalPrice } = Helper.getProductDetails();

    await test.step('1) Register a unique customer', async () => {
        await homePage.clickMyAccount();
        await homePage.clickRegister();
        expect(await registerPage.isRegisterPageExists()).toBeTruthy();
        await registerPage.completeRegistration(customer);
        expect(await registerPage.isAccountCreated()).toBeTruthy();
    });

    await test.step('2) Log out after registration', async () => {
        await homePage.logout();
        expect(await logoutPage.isLogoutPageExists()).toBeTruthy();
        await logoutPage.clickContinue();
    });

    await test.step('3) Log in with the newly created credentials', async () => {
        await homePage.clickLogin();
        await loginPage.login(customer.email, customer.password);
        expect(await myAccountPage.isMyAccountPageExists()).toBeTruthy();
    });

    await test.step('4) Search for and open the product', async () => {
        await homePage.searchProduct(productName);
        expect(await searchPage.isSearchPageExists()).toBeTruthy();
        expect(await searchPage.hasProduct(productName)).toBeTruthy();
        await searchPage.openProduct(productName);
        expect(await productPage.getProductName()).toBe(productName);
    });

    await test.step('5) Add the product and verify the cart', async () => {
        await productPage.addToCart(productQuantity);
        expect(await productPage.isSuccessMessageVisible()).toBeTruthy();
        await homePage.openShoppingCart();
        expect(await cartPage.isCartPageExists()).toBeTruthy();
        expect(await cartPage.hasProduct(productName)).toBeTruthy();
        expect(await cartPage.getQuantity()).toBe(productQuantity);
        expect(await cartPage.getUnitPrice()).toBe('$602.00');
        expect(await cartPage.getTotalPrice()).toBe(totalPrice);
    });

    console.log('✅ End-to-end shopping journey completed successfully.');
});

const loginDataPath = path.resolve(__dirname, '../../testdata/tn_logindata.json');
const loginRows = DataProvider.readJson(loginDataPath) as LoginData[];

for (const [index, row] of loginRows.entries()) {
    test(`${row.testName} data row ${index + 1} @master @sanity @regression @web @datadriven`, async ({
        homePage,
        loginPage,
        myAccountPage
    }) => {
        await test.step(`1) Open login page for ${row.testName}`, async () => {
            await homePage.clickLogin();
            expect(await loginPage.isLoginPageExists()).toBeTruthy();
        });

        await test.step('2) Submit external-file credentials', async () => {
            await loginPage.login(row.email ?? '', row.password ?? '');
        });

        await test.step(`3) Validate ${row.expected} result`, async () => {
            if (row.expected === 'success') {
                expect(await myAccountPage.isMyAccountPageExists()).toBeTruthy();
            } else {
                expect(await loginPage.isWarningMessageVisible()).toBeTruthy();
                expect(await loginPage.getWarningMessage()).toContain(
                    'Warning:'
                );
            }
        });
    });
}
