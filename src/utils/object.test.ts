import { describe, expect, it } from '@jest/globals';
import { addIfNotEmpty, removeUndefined } from './object.ts';

describe('removeUndefined', () => {
  it('drops keys whose values are undefined', () => {
    expect(removeUndefined({ name: 'Ada', email: undefined, age: 30 })).toEqual({ name: 'Ada', age: 30 });
  });

  it('keeps falsy values that are not undefined', () => {
    expect(removeUndefined({ count: 0, active: false, label: '', extra: undefined })).toEqual({
      count: 0,
      active: false,
      label: '',
    });
  });

  it('returns an empty object when every value is undefined', () => {
    expect(removeUndefined({ a: undefined })).toEqual({});
  });
});

describe('addIfNotEmpty', () => {
  it('returns undefined for undefined input', () => {
    expect(addIfNotEmpty(undefined)).toBeUndefined();
  });

  it('returns undefined for an empty object', () => {
    expect(addIfNotEmpty({})).toBeUndefined();
  });

  it('returns the original object when it has keys', () => {
    const value = { id: '1' };
    expect(addIfNotEmpty(value)).toBe(value);
  });
});
