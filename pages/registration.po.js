
import { expect } from '@playwright/test';

export class RegistrationPage {
    constructor(page) {
        this.page = page;

        // XPath locators
        this.nameInput = page.locator('//input[@id="register-name"]');
        this.emailInput = page.locator('//input[@id="register-email"]');
        this.passwordInput = page.locator('//input[@id="register-password"]');
        this.confirmPasswordInput = page.locator('//input[@id="confirm-password"]');
        this.registerButton = page.locator('//button[@id="register-button"]');
        this.registerMessage = page.locator('//p[@id="register-message"]');
        this.loginLink = page.locator('//a[@id="show-login"]');
    }

    async register(name, email, password, confirmPassword) {
        await this.nameInput.fill(name);
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.confirmPasswordInput.fill(confirmPassword);
        await this.registerButton.click();
    }

    async openLogin() {
        await this.loginLink.click();
    }

    async verifyRegistrationMessage(message) {
        await expect(this.registerMessage).toHaveText(message);
    }
}
