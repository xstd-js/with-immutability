import { describe, expect, it } from 'vitest';
import { WithImmutability } from './with-immutability.js';

describe('WithImmutability', () => {
  it('should have immutable behaviour', () => {
    const elt = new WithImmutability();

    expect(elt.immutable).toBe(false);
    expect(() => elt.throwIfImmutable()).not.toThrow();

    elt.makeImmutable();

    expect(elt.immutable).toBe(true);
    expect(() => elt.throwIfImmutable()).toThrow();
  });
});
