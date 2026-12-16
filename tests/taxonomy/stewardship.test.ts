import { describe, expect, it } from 'vitest';
import { stewardshipRoles } from '../../src/taxonomy/stewardship.js';

describe('stewardshipRoles', () => {
  it('has Author, Contributor and View Audience', () => {
    expect(stewardshipRoles.map((r) => r.role)).toEqual(['Author', 'Contributor', 'View Audience']);
  });

  it('only the Author may publish', () => {
    expect(stewardshipRoles.filter((r) => r.publishRights).map((r) => r.role)).toEqual(['Author']);
  });

  it('the View Audience has no edit rights', () => {
    expect(stewardshipRoles.find((r) => r.role === 'View Audience')?.editRights).toBe(false);
  });

  it('is frozen at runtime', () => {
    expect(Object.isFrozen(stewardshipRoles)).toBe(true);
  });
});
