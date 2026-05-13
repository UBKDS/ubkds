import { describe, expect, it } from 'vitest';
import { composeReference } from '../../src/rid/composer.js';
import { parseReference } from '../../src/rid/parser.js';

describe('composeReference', () => {
  it('composes the canonical example', () => {
    expect(composeReference({ subdomain: 520, function: 2, rid: '0A01' })).toBe('520.2.0A01');
  });

  it('pads subdomain to 3 digits', () => {
    expect(composeReference({ subdomain: 0, function: 0, rid: '0000' })).toBe('000.0.0000');
    expect(composeReference({ subdomain: 10, function: 0, rid: '0000' })).toBe('010.0.0000');
    expect(composeReference({ subdomain: 90, function: 0, rid: '0000' })).toBe('090.0.0000');
  });

  it('produces uppercase RID exactly as given', () => {
    expect(composeReference({ subdomain: 500, function: 5, rid: 'ABCD' })).toBe('500.5.ABCD');
  });

  it('round-trips with parseReference', () => {
    const samples = ['000.0.0000', '010.1.A1B2', '520.2.0A01', '990.9.ZZZZ', '700.3.X9Y8'];
    for (const ref of samples) {
      expect(composeReference(parseReference(ref))).toBe(ref);
    }
  });

  it.each([
    ['negative subdomain', { subdomain: -1, function: 0, rid: '0000' }],
    ['subdomain too large', { subdomain: 1000, function: 0, rid: '0000' }],
    ['non-integer subdomain', { subdomain: 5.5, function: 0, rid: '0000' }],
    ['NaN subdomain', { subdomain: NaN, function: 0, rid: '0000' }],
  ])('throws on invalid subdomain: %s', (_label, parts) => {
    expect(() => composeReference(parts)).toThrow(/Invalid subdomain/);
  });

  it.each([
    ['negative function', { subdomain: 500, function: -1, rid: '0000' }],
    ['function 10', { subdomain: 500, function: 10, rid: '0000' }],
    ['non-integer function', { subdomain: 500, function: 1.5, rid: '0000' }],
  ])('throws on invalid function: %s', (_label, parts) => {
    expect(() => composeReference(parts)).toThrow(/Invalid function/);
  });

  it.each([
    ['too short', { subdomain: 500, function: 0, rid: 'ABC' }],
    ['too long', { subdomain: 500, function: 0, rid: 'ABCDE' }],
    ['lowercase', { subdomain: 500, function: 0, rid: 'abcd' }],
    ['contains symbol', { subdomain: 500, function: 0, rid: 'A-01' }],
    ['empty', { subdomain: 500, function: 0, rid: '' }],
  ])('throws on invalid RID: %s', (_label, parts) => {
    expect(() => composeReference(parts)).toThrow(/Invalid RID/);
  });
});
