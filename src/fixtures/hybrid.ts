import { test as apiTest } from './api';
import { AeLoginPage } from '../pages/AeLoginPage';
import { newUser, UserPayload } from '../utils/userFactory';

type HybridFixtures = {
  aeLoginPage: AeLoginPage;
  apiUser: UserPayload;
  blockAds: void;
};

export const test = apiTest.extend<HybridFixtures>({
  aeLoginPage: async ({ page }, use) => use(new AeLoginPage(page)),

  // setup via API, teardown via API
  apiUser: async ({ userApi }, use) => {
    const user = newUser();
    const created = await userApi.create(user);
    if (created.code !== 201) throw new Error(`User setup failed: ${created.message}`);

    await use(user);

    await userApi.delete(user.email, user.password); // best effort, even if the test already deleted it
  },

  // auto fixture: runs for every test without being requested
  blockAds: [async ({ page }, use) => {
    await page.route('**/*', route => {
      const url = route.request().url();
      return /googlesyndication|doubleclick|googleadservices|adservice/.test(url)
        ? route.abort()
        : route.continue();
    });
    await use();
  }, { auto: true }],
});

export { expect } from '@playwright/test';