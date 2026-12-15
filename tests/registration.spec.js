
import { test, expect } from '@playwright/test';
import path from 'path';
import { pathToFileURL } from 'url';

import { LoginPage } from '../pages/login.po.js';
import { RegistrationPage } from '../pages/registration.po.js';

const appUrl = pathToFileURL(path.resolve('index.html')).href;

test.describe('ShopEase - Registration Module', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto(appUrl);

        // Use LoginPage to open the registration form
        const loginPage = new LoginPage(page);
        await loginPage.openRegistration();
    });

    test('REG_001 - Register with valid details', async ({ page }) => {
        const registrationPage = new RegistrationPage(page);

        await registrationPage.register(
            'Test User',
            'newuser@gmail.com',
            'Test123',
            'Test123'
        );

        await registrationPage.verifyRegistrationMessage(
            'Registration successful!'
        );
    });

    test('REG_002 - Register with empty email', async ({ page }) => {
        const registrationPage = new RegistrationPage(page);

        await registrationPage.nameInput.fill('Test User');
        await registrationPage.passwordInput.fill('Test123');
        await registrationPage.confirmPasswordInput.fill('Test123');
        await registrationPage.registerButton.click();

        await expect(registrationPage.registerMessage).not.toBeEmpty();
    });

    test('REG_003 - Register with empty password', async ({ page }) => {
        const registrationPage = new RegistrationPage(page);

        await registrationPage.nameInput.fill('Test User');
        await registrationPage.emailInput.fill('emptytest@gmail.com');
        await registrationPage.confirmPasswordInput.fill('Test123');
        await registrationPage.registerButton.click();

        await expect(registrationPage.registerMessage).not.toBeEmpty();
    });

    test('REG_004 - Register with mismatched passwords', async ({ page }) => {
        const registrationPage = new RegistrationPage(page);

        await registrationPage.register(
            'Test User',
            'mismatch@gmail.com',
            'Test123',
            'Wrong123'
        );

        await registrationPage.verifyRegistrationMessage(
            'Passwords do not match'
        );
    });

    test('REG_005 - Register with an already registered email', async ({ page }) => {
        const registrationPage = new RegistrationPage(page);

        await registrationPage.register(
            'First User',
            'existing@gmail.com',
            'Test123',
            'Test123'
        );

        await registrationPage.verifyRegistrationMessage(
            'Registration successful!'
        );

        await registrationPage.register(
            'Second User',
            'existing@gmail.com',
            'Test123',
            'Test123'
        );

        await registrationPage.verifyRegistrationMessage(
            'Email already registered'
        );
    });
});
