import { describe, expect, it } from '@jest/globals';
import { capitalize, capitalizeWords } from './string.ts';

describe('capitalize', () => {
  it('returns the original value when empty', () => {
    expect(capitalize('')).toBe('');
  });

  it('uppercases the first character', () => {
    expect(capitalize('express')).toBe('Express');
  });

  it('leaves the rest of the string unchanged', () => {
    expect(capitalize('eXPRESS')).toBe('EXPRESS');
  });

  it('handles a single character', () => {
    expect(capitalize('a')).toBe('A');
  });
});

describe('capitalizeWords', () => {
  it('capitalizes each space-separated word', () => {
    expect(capitalizeWords('hello world')).toBe('Hello World');
  });

  it('preserves extra spaces as empty words', () => {
    expect(capitalizeWords('hello  world')).toBe('Hello  World');
  });
});
