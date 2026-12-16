import { describe, expect, it } from 'vitest';
import { planes } from '../../src/taxonomy/model.js';
import { UBKDS_MODEL } from '../../src/types/index.js';

describe('planes', () => {
  it('has three planes in order: Domain, Sensitivity, Lifecycle', () => {
    expect(planes.map((p) => p.name)).toEqual(['Domain', 'Sensitivity', 'Lifecycle']);
    expect(planes.map((p) => p.order)).toEqual([1, 2, 3]);
  });

  it('they govern meaning, access and change', () => {
    expect(planes.map((p) => p.governs)).toEqual(['meaning', 'access', 'change']);
  });

  it('the Domain plane includes the function', () => {
    const domain = planes.find((p) => p.name === 'Domain');
    expect(domain?.covers).toContain('function');
  });

  it('every plane has a question and a description', () => {
    for (const p of planes) {
      expect(p.question.length).toBeGreaterThan(0);
      expect(p.description.length).toBeGreaterThan(0);
    }
  });

  it('is frozen at runtime', () => {
    expect(Object.isFrozen(planes)).toBe(true);
  });
});

describe('UBKDS_MODEL', () => {
  it('states the model exactly', () => {
    expect(UBKDS_MODEL).toBe(
      'Meaning should be stable. Access should be intentional. Change should be visible.',
    );
  });
});
