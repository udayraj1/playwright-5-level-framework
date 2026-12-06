import { test, expect } from '../../src/fixtures/hybrid';

test.describe('Hybrid: API setup, UI verification @hybrid', () => {
  test('API-created user can log in through the UI', async ({ aeLoginPage, apiUser }) => {
    await aeLoginPage.goto();
    await aeLoginPage.login(apiUser.email, apiUser.password);
    await aeLoginPage.expectLoggedInAs(apiUser.name);
  });

  test('wrong password is rejected in the UI', async ({ aeLoginPage, apiUser }) => {
    await aeLoginPage.goto();
    await aeLoginPage.login(apiUser.email, 'WrongPass#1');
    await aeLoginPage.expectLoginError();
  });

  test('UI login fails after the user is deleted via API', async ({ aeLoginPage, apiUser, userApi }) => {
    const deleted = await userApi.delete(apiUser.email, apiUser.password);
    expect(deleted.code).toBe(200);

    await aeLoginPage.goto();
    await aeLoginPage.login(apiUser.email, apiUser.password);
    await aeLoginPage.expectLoginError();
  });
});