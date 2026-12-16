import { describe, expect, it } from 'vitest';
import {
  isValidScopeDimensions,
  isValidSensitivityLabel,
} from '../../src/validation/sensitivity.js';

describe('isValidSensitivityLabel', () => {
  it.each([
    'External - General',
    'External - Scoped',
    'Internal - General',
    'Internal - Scoped',
    'Controlled - Restricted',
    'Controlled - Confidential',
  ])('accepts canonical label: %s', (label) => {
    expect(isValidSensitivityLabel(label)).toBe(true);
  });

  it.each([
    'external - general', // lowercase
    'External-General', // no spaces around the hyphen
    'Public',
    'Internal',
    '',
  ])('rejects non-canonical label string: %s', (label) => {
    expect(isValidSensitivityLabel(label)).toBe(false);
  });

  it.each([null, undefined, 42, true, [], {}])('rejects non-string input: %s', (value) => {
    expect(isValidSensitivityLabel(value)).toBe(false);
  });
});

describe('isValidScopeDimensions', () => {
  it('accepts 1 dimension with 1 value', () => {
    expect(isValidScopeDimensions([['engineering']])).toBe(true);
  });

  it('accepts up to 3 dimensions (canonical maximum)', () => {
    expect(isValidScopeDimensions([['eng', 'product'], ['US'], ['fulltime']])).toBe(true);
  });

  it('accepts multi-value within a dimension', () => {
    expect(isValidScopeDimensions([['eng', 'product', 'design']])).toBe(true);
  });

  it('rejects more than 3 dimensions', () => {
    expect(isValidScopeDimensions([['a'], ['b'], ['c'], ['d']])).toBe(false);
  });

  it('rejects zero dimensions (a scoped label must define at least one)', () => {
    expect(isValidScopeDimensions([])).toBe(false);
  });

  it('rejects an empty dimension', () => {
    expect(isValidScopeDimensions([[]])).toBe(false);
    expect(isValidScopeDimensions([['eng'], []])).toBe(false);
  });

  it('rejects non-string values inside a dimension', () => {
    expect(isValidScopeDimensions([[1, 2]])).toBe(false);
    expect(isValidScopeDimensions([[null]])).toBe(false);
    expect(isValidScopeDimensions([[''], ['x']])).toBe(false);
  });

  it.each([null, undefined, 'eng', 42, true, {}])('rejects non-array input: %s', (value) => {
    expect(isValidScopeDimensions(value)).toBe(false);
  });

  it('rejects an element that is not itself an array', () => {
    expect(isValidScopeDimensions(['eng'])).toBe(false);
  });
});

describe('legacy dash forms', () => {
  it('still accepts labels written with an en dash or em dash', async () => {
    const { isValidSensitivityLabel } = await import('../../src/validation/sensitivity.js');
    expect(isValidSensitivityLabel('Internal \u2013 General')).toBe(true);
    expect(isValidSensitivityLabel('Controlled \u2014 Confidential')).toBe(true);
  });
});
