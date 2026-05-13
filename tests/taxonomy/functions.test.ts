import { describe, expect, it } from 'vitest';
import { functions, getFunction } from '../../src/taxonomy/functions.js';

describe('functions', () => {
  it('contains exactly 10 functional subcodes', () => {
    expect(functions).toHaveLength(10);
  });

  it('uses canonical codes 0..9 in order', () => {
    expect(functions.map((f) => f.code)).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
  });

  it('every function has a non-empty name and definition', () => {
    for (const f of functions) {
      expect(f.name.length).toBeGreaterThan(0);
      expect(f.definition.length).toBeGreaterThan(0);
    }
  });

  it('function .2 is "Procedures and SOPs" (spot check)', () => {
    const f = getFunction(2);
    expect(f).toBeDefined();
    expect(f?.name).toBe('Procedures and SOPs');
  });

  it('function .5 covers Checklists/Forms/Templates (spot check)', () => {
    const f = getFunction(5);
    expect(f?.name).toContain('Checklists');
    expect(f?.name).toContain('Templates');
  });

  it('is frozen at runtime', () => {
    expect(Object.isFrozen(functions)).toBe(true);
  });
});

describe('getFunction', () => {
  it('returns the function for a valid code', () => {
    expect(getFunction(0)?.code).toBe(0);
    expect(getFunction(9)?.code).toBe(9);
  });

  it('returns undefined for an out-of-range code', () => {
    expect(getFunction(-1)).toBeUndefined();
    expect(getFunction(10)).toBeUndefined();
    expect(getFunction(100)).toBeUndefined();
  });
});
