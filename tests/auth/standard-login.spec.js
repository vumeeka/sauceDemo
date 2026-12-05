const { test, expect } = require('../../src/fixtures/base');
const { LoginPage } = require('../../src/pages/LoginPage');
const users = require('../data/users.json');

test.describe('Authentication @smoke @critical', () => {
  test('standard user successfully logs in @smoke @critical', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.open();

    const inventoryPage = await loginPage.login(
      users.standard.username,
      users.standard.password,
    );

    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(inventoryPage.productsLabel).toBeVisible();
  });
});
