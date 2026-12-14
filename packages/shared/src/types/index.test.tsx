import { describe, expectTypeOf, it } from 'vitest';

import type { IUser } from './index';

describe('shared types', () => {
  it('describes a user with an email, name and role', () => {
    expectTypeOf<IUser>().toHaveProperty('email').toEqualTypeOf<string>();
    expectTypeOf<IUser>().toHaveProperty('name').toEqualTypeOf<string>();
    expectTypeOf<IUser>().toHaveProperty('role').toEqualTypeOf<string>();
  });
});
