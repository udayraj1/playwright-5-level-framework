import { test, expect } from '../../src/fixtures/api';
import { ProductListSchema } from '../../src/schemas/product.schema';

test.describe('Response schema @api', () => {
  test('product list matches schema', async ({ productApi }) => {
    const res = await productApi.list();
    const parsed = ProductListSchema.safeParse(res.body);
    expect(parsed.success, JSON.stringify(parsed.error?.issues)).toBeTruthy();
  });

  test('search returns products matching schema', async ({ productApi }) => {
    const res = await productApi.search('top');
    expect(res.code).toBe(200);
    const parsed = ProductListSchema.safeParse(res.body);
    expect(parsed.success, JSON.stringify(parsed.error?.issues)).toBeTruthy();
  });

  test('brands list is a non-empty array', async ({ productApi }) => {
    const res = await productApi.brands();
    expect(res.code).toBe(200);
    expect(res.body.brands.length).toBeGreaterThan(0);
  });
});

test.describe('Negative cases @api', () => {
  test('search without search_product returns 400', async ({ productApi }) => {
    const res = await productApi.search();
    expect(res.code).toBe(400);
    expect(res.message).toContain('search_product parameter is missing');
  });

  test('verifyLogin without email returns 400', async ({ userApi }) => {
    const res = await userApi.verifyLoginMissingEmail('Test@1234');
    expect(res.code).toBe(400);
    expect(res.message).toContain('missing');
  });

  test('DELETE on verifyLogin is not supported', async ({ userApi }) => {
    const res = await userApi.deleteVerifyLogin();
    expect(res.code).toBe(405);
  });

  test('PUT on brandsList is not supported', async ({ productApi }) => {
    const res = await productApi.putBrands();
    expect(res.code).toBe(405);
  });
});