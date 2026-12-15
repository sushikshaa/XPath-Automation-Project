
import { test } from '@playwright/test';
import path from 'path';
import { pathToFileURL } from 'url';

import { LoginPage } from '../pages/login.po.js';
import { RegistrationPage } from '../pages/registration.po.js';

const appUrl = pathToFileURL(path.resolve('index.html')).href;

test.describe('ShopEase - Login Module', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto(appUrl);
    });

    test('LOGIN_001 - Login with valid credentials', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const registrationPage = new RegistrationPage(page);

        // Register a user first
        await loginPage.openRegistration();

        await registrationPage.register(
            'Test User',
            'validuser@gmail.com',
            'Test123',
            'Test123'
        );

        await registrationPage.verifyRegistrationMessage(
            'Registration successful!'
        );

        // Return to login and log in
        await registrationPage.openLogin();

        await loginPage.login('validuser@gmail.com', 'Test123');

        await loginPage.verifyLoginMessage('Login successful!');
    });

    test('LOGIN_002 - Login with invalid email', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.login('wrongemail@gmail.com', 'Test123');

        await loginPage.verifyLoginMessage('Invalid email or password');
    });

    test('LOGIN_003 - Login with incorrect password', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.login('test@gmail.com', 'Wrong123');

        await loginPage.verifyLoginMessage('Invalid email or password');
    });

    test('LOGIN_004 - Login with empty email', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.passwordInput.fill('Test123');
        await loginPage.loginButton.click();

        await loginPage.verifyLoginMessage(
            'Please enter email and password'
        );
    });

    test('LOGIN_005 - Login with empty password', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.emailInput.fill('test@gmail.com');
        await loginPage.loginButton.click();

        await loginPage.verifyLoginMessage(
            'Please enter email and password'
        );
    });

    test('LOGIN_006 - Login with both fields empty', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.loginButton.click();

        await loginPage.verifyLoginMessage(
            'Please enter email and password'
        );
    });
});
