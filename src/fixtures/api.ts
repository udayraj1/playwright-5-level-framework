import { test as base } from '@playwright/test';
import { UserApi } from '../api/UserApi';
import { ProductApi } from '../api/ProductApi';

type ApiFixtures = { userApi: UserApi; productApi: ProductApi };

export const test = base.extend<ApiFixtures>({
  userApi: async ({ request }, use) => use(new UserApi(request)),
  productApi: async ({ request }, use) => use(new ProductApi(request)),
});

export { expect } from '@playwright/test';