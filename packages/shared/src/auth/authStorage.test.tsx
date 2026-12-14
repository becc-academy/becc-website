import { afterEach, describe, expect, it } from 'vitest';

import type { IUser } from '../types';
import { authStorage } from './authStorage';

const user = { id: '1', email: 'ama@example.com', name: 'Ama Mensah' } as unknown as IUser;

describe('authStorage', () => {
  afterEach(async () => {
    await authStorage.clearAuth();
  });

  it('stores and returns the signed-in user', async () => {
    expect(await authStorage.getUser()).toBeNull();
    await authStorage.setUser(user);
    expect(await authStorage.getUser()).toEqual(user);
  });

  it('is authenticated only while the token has not expired', async () => {
    expect(await authStorage.isAuthenticated()).toBe(false);

    await authStorage.setTokens({
      accessToken: 'a',
      refreshToken: 'r',
      expiresAt: Date.now() + 60_000,
    });
    expect(await authStorage.isAuthenticated()).toBe(true);

    await authStorage.setTokens({
      accessToken: 'a',
      refreshToken: 'r',
      expiresAt: Date.now() - 1,
    });
    expect(await authStorage.isAuthenticated()).toBe(false);
  });

  it('clears the user and tokens on sign-out', async () => {
    await authStorage.setUser(user);
    await authStorage.setTokens({ accessToken: 'a', refreshToken: 'r', expiresAt: Date.now() + 1 });

    await authStorage.clearAuth();

    expect(await authStorage.getUser()).toBeNull();
    expect(await authStorage.getTokens()).toBeNull();
  });
});
