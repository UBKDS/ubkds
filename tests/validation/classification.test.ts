import { describe, expect, it } from 'vitest';
import {
  isValidDomain,
  isValidFunction,
  isValidReference,
  isValidSubdomain,
} from '../../src/validation/classification.js';

describe('isValidDomain', () => {
  it('accepts every canonical domain code', () => {
    for (const code of [0, 100, 200, 300, 400, 500, 600, 700, 800, 900]) {
      expect(isValidDomain(code)).toBe(true);
    }
  });

  it.each([1, 50, 99, 101, 250, 950, 1000, -100, 1.5, NaN])(
    'rejects non-canonical numeric value: %s',
    (code) => {
      expect(isValidDomain(code)).toBe(false);
    },
  );

  it.each([null, undefined, '500', true, [], {}])('rejects non-number input: %s', (value) => {
    expect(isValidDomain(value)).toBe(false);
  });
});

describe('isValidSubdomain', () => {
  it('accepts canonical subdomain codes (spot check)', () => {
    for (const code of [0, 10, 90, 100, 520, 720, 990]) {
      expect(isValidSubdomain(code)).toBe(true);
    }
  });

  it.each([1, 5, 11, 99, 105, 521, 995, 1000, -10])(
    'rejects non-canonical subdomain code: %s',
    (code) => {
      expect(isValidSubdomain(code)).toBe(false);
    },
  );

  it.each([null, undefined, '520', true, [], {}])('rejects non-number input: %s', (value) => {
    expect(isValidSubdomain(value)).toBe(false);
  });
});

describe('isValidFunction', () => {
  it('accepts every canonical function code 0..9', () => {
    for (let code = 0; code <= 9; code++) {
      expect(isValidFunction(code)).toBe(true);
    }
  });

  it.each([-1, 10, 100, 1.5, NaN])('rejects out-of-range function code: %s', (code) => {
    expect(isValidFunction(code)).toBe(false);
  });

  it.each([null, undefined, '2', true, [], {}])('rejects non-number input: %s', (value) => {
    expect(isValidFunction(value)).toBe(false);
  });
});

describe('isValidReference', () => {
  it.each(['520.2.0A01', '000.0.0000', '990.9.ZZZZ', '500.5.ABCD'])(
    'accepts a canonically-valid reference: %s',
    (ref) => {
      expect(isValidReference(ref)).toBe(true);
    },
  );

  it('rejects a structurally valid reference whose subdomain does not exist', () => {
    // 521 is structurally valid (3 digits, 0..999) but not a canonical sub-domain code.
    expect(isValidReference('521.2.0A01')).toBe(false);
  });

  it('rejects a malformed reference string', () => {
    expect(isValidReference('520.2.0a01')).toBe(false);
    expect(isValidReference('not a reference')).toBe(false);
    expect(isValidReference('520.2')).toBe(false);
  });

  it.each([null, undefined, 42, true, [], {}])('rejects non-string input: %s', (value) => {
    expect(isValidReference(value)).toBe(false);
  });
});
