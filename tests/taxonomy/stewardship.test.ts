import { describe, expect, it } from 'vitest';
import { STEWARDSHIP_PRINCIPLE, stewardshipRoles } from '../../src/taxonomy/stewardship.js';

describe('stewardshipRoles', () => {
  it('has System Steward, Author, Contributor and View Audience, top down', () => {
    expect(stewardshipRoles.map((r) => r.role)).toEqual([
      'System Steward',
      'Author',
      'Contributor',
      'View Audience',
    ]);
  });

  it('only the System Steward and the Author may publish', () => {
    expect(stewardshipRoles.filter((r) => r.publishRights).map((r) => r.role)).toEqual([
      'System Steward',
      'Author',
    ]);
  });

  it('the System Steward holds override rights', () => {
    expect(stewardshipRoles.find((r) => r.role === 'System Steward')?.description).toContain(
      'override rights over every lifecycle state',
    );
  });

  it("the Author is the artifact's owner", () => {
    expect(stewardshipRoles.find((r) => r.role === 'Author')?.description).toContain(
      "The artifact's owner",
    );
  });

  it('the View Audience has no edit rights but flags outdated or missing knowledge', () => {
    const audience = stewardshipRoles.find((r) => r.role === 'View Audience');
    expect(audience?.editRights).toBe(false);
    expect(audience?.description).toContain(
      'flags knowledge that is out of date, wrong or missing',
    );
  });

  it('every role is a steward', () => {
    expect(STEWARDSHIP_PRINCIPLE).toContain(
      'Everyone who works with a knowledge item is one of its stewards',
    );
  });

  it('is frozen at runtime', () => {
    expect(Object.isFrozen(stewardshipRoles)).toBe(true);
  });
});
