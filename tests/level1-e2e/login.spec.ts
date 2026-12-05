import { test } from '../../src/fixtures/base';
import users from '../../src/data/users.json';

test.describe('Login @smoke', () => {
  test('valid user lands on inventory', async ({ loginPage, inventoryPage }) => {
    await loginPage.goto();
    await loginPage.login(users.standard.username, users.standard.password);
    await inventoryPage.expectLoaded();
  });

  test('locked user sees error', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(users.locked.username, users.locked.password);
    await loginPage.expectError(/locked out/i);
  });
});