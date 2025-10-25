// tests/login.spec.js

const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../page/login');

test('Login Test', async ({ page }) => {
    const login = new LoginPage(page);
    await login.navigate();
    await login.login('admin@saarcmasts.com', '123456');
    await page.waitForTimeout(3000);
    
    await expect(page).toHaveURL('https://snowy-badlands-jqhdkcy69ej2.vapor-farm-c1.com/dashboard');
    
    await page.screenshot({ path: 'screenshots/loginTest.png' });
})
