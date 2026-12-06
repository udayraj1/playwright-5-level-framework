import { test, expect } from '../../src/fixtures/api';

test.describe('Products API @api', () => {
  test('list returns products', async ({ productApi }) => {
    const res = await productApi.list();
    expect(res.code).toBe(200);
    expect(res.body.products.length).toBeGreaterThan(0);
  });

  test('POST on list is not supported', async ({ productApi }) => {
    const res = await productApi.postList();
    expect(res.code).toBe(405);
    expect(res.message).toContain('not supported');
  });
});