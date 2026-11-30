/**
 * Test Case: Successful customer registration
 *
 * Tags: @master @sanity @regression @web
 *
 * Steps:
 * 1) Navigate to the TutorialsNinja registration page
 * 2) Complete registration with unique customer details
 * 3) Verify account creation and authenticated account navigation
 */

import { test, expect } from '../../fixtures/pageFixtures';
import { RandomDataUtil } from '../../utils/dataGenerator';

test('Customer registration test @master @sanity @regression @web', async ({
    homePage,
    registerPage,
    myAccountPage
}) => {
    const customer = {
        firstName: RandomDataUtil.getFirstName(),
        lastName: RandomDataUtil.getLastName(),
        email: RandomDataUtil.getUniqueEmail(),
        telephone: RandomDataUtil.getPhoneNumber(),
        password: RandomDataUtil.getPassword(12)
    };

    await test.step('1) Navigate to My Account > Register', async () => {
        await homePage.clickMyAccount();
        await homePage.clickRegister();
        expect(await registerPage.isRegisterPageExists()).toBeTruthy();
    });

    await test.step('2) Submit a registration with unique customer details', async () => {
        await registerPage.completeRegistration(customer);
    });

    await test.step('3) Verify account creation and the confirmation message', async () => {
        expect(await registerPage.isAccountCreated()).toBeTruthy();
    });

    await test.step('4) Verify the new account is available from account navigation', async () => {
        await homePage.openMyAccountPage();
        expect(await myAccountPage.isMyAccountPageExists()).toBeTruthy();
    });

    console.log('✅ Customer registration completed successfully.');
});
