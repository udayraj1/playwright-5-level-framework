import { test, expect } from '../../src/fixtures/api';
import { newUser } from '../../src/utils/userFactory';

test.describe('User API @api', () => {
  test('create, read, login and delete a user', async ({ userApi }) => {
    const user = newUser();
    try {
      const created = await userApi.create(user);
      expect(created.code).toBe(201);
      expect(created.message).toBe('User created!');

      const fetched = await userApi.getByEmail(user.email);
      expect(fetched.code).toBe(200);
      expect(fetched.body.user.email).toBe(user.email);

      const login = await userApi.verifyLogin(user.email, user.password);
      expect(login.code).toBe(200);
      expect(login.message).toBe('User exists!');
    } finally {
      const deleted = await userApi.delete(user.email, user.password);
      expect(deleted.code).toBe(200);
    }
  });

  test('duplicate email is rejected', async ({ userApi }) => {
    const user = newUser();
    try {
      await userApi.create(user);
      const dup = await userApi.create(user);
      expect(dup.code).toBe(400);
      expect(dup.message).toBe('Email already exists!');
    } finally {
      await userApi.delete(user.email, user.password);
    }
  });

  test('login fails after account is deleted', async ({ userApi }) => {
    const user = newUser();
    await userApi.create(user);
    await userApi.delete(user.email, user.password);
    const login = await userApi.verifyLogin(user.email, user.password);
    expect(login.code).toBe(404);
  });
});