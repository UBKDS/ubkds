import { describe, expect, it } from 'vitest';
import { parseReference } from '../../src/rid/parser.js';

describe('parseReference', () => {
  it('parses the canonical example "520.2.0A01"', () => {
    expect(parseReference('520.2.0A01')).toEqual({
      subdomain: 520,
      function: 2,
      rid: '0A01',
    });
  });

  it('parses subdomain 000 with leading zeros', () => {
    expect(parseReference('000.0.0000')).toEqual({
      subdomain: 0,
      function: 0,
      rid: '0000',
    });
  });

  it('parses every functional subcode 0..9', () => {
    for (let fn = 0; fn <= 9; fn++) {
      const parsed = parseReference(`100.${String(fn)}.ABCD`);
      expect(parsed.function).toBe(fn);
    }
  });

  it('parses subdomain 990 (highest)', () => {
    expect(parseReference('990.9.ZZZZ')).toEqual({
      subdomain: 990,
      function: 9,
      rid: 'ZZZZ',
    });
  });

  it.each([
    ['empty string', ''],
    ['too short subdomain', '52.2.0A01'],
    ['too long subdomain', '5200.2.0A01'],
    ['multi-digit function', '520.22.0A01'],
    ['too short rid', '520.2.0A0'],
    ['too long rid', '520.2.0A012'],
    ['lowercase rid', '520.2.0a01'],
    ['rid with symbol', '520.2.0A-1'],
    ['missing dots', '52020A01'],
    ['extra dots', '520..2.0A01'],
    ['trailing whitespace', '520.2.0A01 '],
    ['leading whitespace', ' 520.2.0A01'],
    ['rid with hyphen', '520-2-0A01'],
  ])('throws on malformed input: %s', (_label, ref) => {
    expect(() => parseReference(ref)).toThrow(/Invalid UBKDS reference/);
  });
});
