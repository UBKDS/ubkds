import { describe, expect, it } from 'vitest';
import { getSensitivityLabel, sensitivityLabels } from '../../src/taxonomy/sensitivity.js';

describe('sensitivityLabels', () => {
  it('contains exactly 6 labels', () => {
    expect(sensitivityLabels).toHaveLength(6);
  });

  it('covers all 3 tiers with exactly 2 labels each', () => {
    const counts = sensitivityLabels.reduce<Record<string, number>>((acc, l) => {
      acc[l.tier] = (acc[l.tier] ?? 0) + 1;
      return acc;
    }, {});
    expect(counts).toEqual({ external: 2, internal: 2, controlled: 2 });
  });

  it('Scoped labels require scope; General/Restricted/Confidential do not', () => {
    expect(getSensitivityLabel('External - General')?.requiresScope).toBe(false);
    expect(getSensitivityLabel('External - Scoped')?.requiresScope).toBe(true);
    expect(getSensitivityLabel('Internal - General')?.requiresScope).toBe(false);
    expect(getSensitivityLabel('Internal - Scoped')?.requiresScope).toBe(true);
    expect(getSensitivityLabel('Controlled - Restricted')?.requiresScope).toBe(false);
    expect(getSensitivityLabel('Controlled - Confidential')?.requiresScope).toBe(false);
  });

  it('every label has a non-empty description', () => {
    for (const l of sensitivityLabels) {
      expect(l.description.length).toBeGreaterThan(0);
    }
  });

  it('label values are unique', () => {
    const names = new Set(sensitivityLabels.map((l) => l.label));
    expect(names.size).toBe(sensitivityLabels.length);
  });

  it('is frozen at runtime', () => {
    expect(Object.isFrozen(sensitivityLabels)).toBe(true);
  });
});

describe('getSensitivityLabel', () => {
  it('returns the label for a valid name', () => {
    expect(getSensitivityLabel('Internal - General')?.tier).toBe('internal');
  });

  it('returns undefined for unknown / malformed names', () => {
    expect(getSensitivityLabel('internal - general')).toBeUndefined();
    expect(getSensitivityLabel('Public')).toBeUndefined();
    expect(getSensitivityLabel('')).toBeUndefined();
  });
});

describe('SENSITIVITY_RULES and SCOPE_LOGIC', () => {
  it('has the five access rules', async () => {
    const { SENSITIVITY_RULES } = await import('../../src/taxonomy/sensitivity.js');
    expect(SENSITIVITY_RULES).toHaveLength(5);
    expect(SENSITIVITY_RULES[0]).toBe('Sensitivity defines eligibility, not timing.');
    expect(Object.isFrozen(SENSITIVITY_RULES)).toBe(true);
  });

  it('scope values combine with OR inside a dimension and AND across dimensions', async () => {
    const { SCOPE_LOGIC } = await import('../../src/types/index.js');
    expect(SCOPE_LOGIC).toEqual({ withinDimension: 'OR', acrossDimensions: 'AND' });
    expect(Object.isFrozen(SCOPE_LOGIC)).toBe(true);
  });
});

describe('label form', () => {
  it('labels use a plain hyphen', async () => {
    const { sensitivityLabels, getSensitivityLabel } =
      await import('../../src/taxonomy/sensitivity.js');
    expect(
      sensitivityLabels.every((l) => l.label.includes(' - ') && !/[\u2013\u2014]/.test(l.label)),
    ).toBe(true);
    expect(getSensitivityLabel('External \u2013 Scoped')?.label).toBe('External - Scoped');
  });
});
