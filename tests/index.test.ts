// Integration test for the public API barrel.
// Verifies the surface a downstream consumer sees via `import { ... } from 'ubkds'`.

import { describe, expect, it } from 'vitest';
import * as ubkds from '../src/index.js';

describe('public API barrel', () => {
  it('exports all taxonomy data arrays', () => {
    expect(ubkds.domains).toHaveLength(10);
    expect(ubkds.subdomains).toHaveLength(100);
    expect(ubkds.functions).toHaveLength(10);
    expect(ubkds.sensitivityLabels).toHaveLength(6);
    expect(ubkds.lifecycleStates).toHaveLength(5);
    expect(ubkds.RETIRED_VERSIONING).toBeTruthy();
    expect(ubkds.lifecycleTransitions).toBeDefined();
    expect(ubkds.planes).toHaveLength(3);
    expect(ubkds.stewardshipRoles).toHaveLength(4);
    expect(ubkds.STEWARDSHIP_PRINCIPLE).toBeTruthy();
    expect(ubkds.AUTHORITATIVE_SCOPE).toContain('non-authoritative by default');
    expect(ubkds.KNOWLEDGE_ITEM_DEFINITION).toContain('knowledge article or an artifact');
    expect(ubkds.lifecycleVersioning).toHaveLength(3);
    expect(ubkds.LIFECYCLE_RULES).toHaveLength(5);
    expect(ubkds.REVIEW_OUTCOMES).toHaveLength(4);
    expect(ubkds.SENSITIVITY_RULES).toHaveLength(5);
    expect(ubkds.filingRules).toHaveLength(5);
    expect(ubkds.filingExamples.length).toBeGreaterThan(0);
    expect(ubkds.sharedReferenceChecks).toHaveLength(3);
    expect(ubkds.FILING_PRINCIPLE).toBeTruthy();
    expect(ubkds.SHARED_REFERENCE_RULE).toBeTruthy();
    expect(ubkds.UNIQUE_TITLE_RULE).toBeTruthy();
  });

  it('exports all lookup functions', () => {
    expect(ubkds.getDomain(500)?.code).toBe(500);
    expect(ubkds.getSubdomain(520)?.code).toBe(520);
    expect(ubkds.getFunction(2)?.code).toBe(2);
    expect(ubkds.getSensitivityLabel('Internal - General')?.tier).toBe('internal');
    expect(ubkds.getSubdomainsForDomain(500)).toHaveLength(10);
  });

  it('exports the RID engine', () => {
    const rid = ubkds.generateRID();
    expect(rid).toHaveLength(ubkds.RID_LENGTH);

    const composed = ubkds.composeReference({ subdomain: 520, function: 2, rid: '0A01' });
    expect(composed).toBe('520.2.0A01');

    const parsed = ubkds.parseReference('520.2.0A01');
    expect(parsed).toEqual({ subdomain: 520, function: 2, rid: '0A01' });
  });

  it('exports all validators', () => {
    expect(ubkds.isValidDomain(500)).toBe(true);
    expect(ubkds.isValidSubdomain(520)).toBe(true);
    expect(ubkds.isValidFunction(2)).toBe(true);
    expect(ubkds.isValidRID('0A01')).toBe(true);
    expect(ubkds.isValidReference('520.2.0A01')).toBe(true);
    expect(ubkds.isValidSensitivityLabel('External - General')).toBe(true);
    expect(ubkds.isValidScopeDimensions([['eng']])).toBe(true);
    expect(ubkds.isValidLifecycleTransition('draft', 'published')).toBe(true);
  });

  it('exports all constants', () => {
    expect(ubkds.UBKDS_VERSION).toBe('1.2');
    expect(ubkds.DEFAULT_RID).toBe('0000');
    expect(ubkds.RID_CHARSET).toBe('ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789');
    expect(ubkds.RID_LENGTH).toBe(4);
    expect(ubkds.MAX_SCOPE_DIMENSIONS).toBe(3);
    expect(ubkds.VALID_REVIEW_CADENCES).toEqual([6, 12, 24, 36]);
    expect(ubkds.SCOPE_LOGIC).toEqual({ withinDimension: 'OR', acrossDimensions: 'AND' });
    expect(ubkds.UBKDS_MODEL).toMatch(/^Meaning should be stable\./);
  });

  it('end-to-end: generate a RID, compose a reference, validate it', () => {
    const rid = ubkds.generateRID();
    const ref = ubkds.composeReference({ subdomain: 520, function: 2, rid });
    expect(ubkds.isValidReference(ref)).toBe(true);
    const parsed = ubkds.parseReference(ref);
    expect(parsed.rid).toBe(rid);
  });
});
