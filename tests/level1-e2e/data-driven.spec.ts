import { test, expect } from '../../src/fixtures/base';
import users from '../../src/data/users.json';
import products from '../../src/data/products.json';

// One test generated per product
test.describe('Add each product to cart @regression', () => {
  for (const product of products) {
    test(`add ${product.name}`, async ({ loggedInInventory }) => {
      await loggedInInventory.addToCart(product.slug);
      await expect(loggedInInventory.cartBadge).toHaveText('1');
    });
  }
});

// One test generated per user that should be able to log in
const allowedUsers = [users.standard, users.problem, users.glitch];

test.describe('Login for multiple users @regression', () => {
  for (const user of allowedUsers) {
    test(`login as ${user.username}`, async ({ loginPage, inventoryPage }) => {
      await loginPage.goto();
      await loginPage.login(user.username, user.password);
      await inventoryPage.expectLoaded(15000);
    });
  }
});

// Negative cases
const badLogins = [
  { name: 'wrong password', user: 'standard_user', pass: 'wrong', error: /do not match/i },
  { name: 'empty username', user: '', pass: 'secret_sauce', error: /Username is required/i },
  { name: 'empty password', user: 'standard_user', pass: '', error: /Password is required/i },
];

test.describe('Invalid login @regression', () => {
  for (const c of badLogins) {
    test(c.name, async ({ loginPage }) => {
      await loginPage.goto();
      await loginPage.login(c.user, c.pass);
      await loginPage.expectError(c.error);
    });
  }
});