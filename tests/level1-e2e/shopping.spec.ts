import { test, expect } from '../../src/fixtures/base';

test.describe('Cart @regression', () => {
  test('add item updates cart badge', async ({ loggedInInventory }) => {
    await loggedInInventory.addToCart('sauce-labs-backpack');
    await expect(loggedInInventory.cartBadge).toHaveText('1');
  });

  test('remove item from cart', async ({ loggedInInventory, cartPage }) => {
    await loggedInInventory.addToCart('sauce-labs-backpack');
    await cartPage.open();
    await cartPage.remove('sauce-labs-backpack');
    await expect(cartPage.items).toHaveCount(0);
  });
});

test.describe('Sorting @regression', () => {
  test('price low to high', async ({ loggedInInventory }) => {
    await loggedInInventory.sortBy('lohi');
    const prices = await loggedInInventory.prices();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test('price high to low', async ({ loggedInInventory }) => {
    await loggedInInventory.sortBy('hilo');
    const prices = await loggedInInventory.prices();
    expect(prices).toEqual([...prices].sort((a, b) => b - a));
  });
});

test.describe('Checkout @smoke @regression', () => {
  test('complete purchase end to end', async ({ loggedInInventory, cartPage, checkoutPage }) => {
    await loggedInInventory.addToCart('sauce-labs-backpack');
    await cartPage.open();
    await cartPage.checkout();
    await checkoutPage.fillDetails('Udayraj', 'Sawant', '411001');
    await checkoutPage.finish();
    await checkoutPage.expectOrderComplete();
  });
});