import { describe, expect, it } from 'vitest';
import { isValidRID } from '../../src/validation/rid.js';

describe('isValidRID', () => {
  it.each(['0000', '0A01', 'ABCD', 'Z9Z9', 'ZZZZ', '9999'])('accepts valid RID: %s', (rid) => {
    expect(isValidRID(rid)).toBe(true);
  });

  it.each([
    ['too short', '000'],
    ['too long', '00000'],
    ['lowercase', '0a01'],
    ['symbol', '0A-1'],
    ['space', '0A 1'],
    ['empty', ''],
  ])('rejects malformed string: %s', (_label, rid) => {
    expect(isValidRID(rid)).toBe(false);
  });

  it.each([null, undefined, 42, true, false, [], {}, ['0A01']])(
    'rejects non-string input: %s',
    (value) => {
      expect(isValidRID(value)).toBe(false);
    },
  );
});
