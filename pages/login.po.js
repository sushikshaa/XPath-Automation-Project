
import { expect } from '@playwright/test';

export class LoginPage {
    constructor(page) {
        this.page = page;

        // XPath locators
        this.emailInput = page.locator('//input[@id="login-email"]');
        this.passwordInput = page.locator('//input[@id="login-password"]');
        this.loginButton = page.locator('//button[@id="login-button"]');
        this.loginMessage = page.locator('//p[@id="login-message"]');
        this.registerLink = page.locator('//a[@id="show-register"]');
    }

    async login(email, password) {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

    async openRegistration() {
        await this.registerLink.click();
    }

    async verifyLoginMessage(message) {
        await expect(this.loginMessage).toHaveText(message);
    }
}
