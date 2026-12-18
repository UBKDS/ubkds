import { describe, expect, it } from 'vitest';
import {
  FILING_PRINCIPLE,
  filingExamples,
  filingRules,
  SHARED_REFERENCE_RULE,
  sharedReferenceChecks,
  UNIQUE_TITLE_RULE,
} from '../../src/taxonomy/filing.js';
import { getFunction, getSubdomain } from '../../src/index.js';

describe('filingRules', () => {
  it('has the five questions, in order', () => {
    expect(filingRules.map((r) => r.step)).toEqual([1, 2, 3, 4, 5]);
    expect(filingRules.map((r) => r.question)).toEqual([
      'Does it change as one piece?',
      'What is it for?',
      'What is most of it about?',
      "Can't pick one?",
      'What does most of it do?',
    ]);
  });

  it('sends one domain to its x00 and several domains to 000', () => {
    expect(filingRules[3]?.rule).toContain('One domain goes to its first sub-domain (x00)');
    expect(filingRules[3]?.rule).toContain('several domains go to 000');
  });

  it('breaks a function tie on the lowest number from .1 to .9', () => {
    expect(filingRules[4]?.rule).toContain('the lowest number from .1 to .9 wins');
  });

  it('never gives a second code', () => {
    expect(FILING_PRINCIPLE).toContain('never a second code');
  });

  it('is frozen at runtime', () => {
    expect(Object.isFrozen(filingRules)).toBe(true);
    expect(Object.isFrozen(filingExamples)).toBe(true);
    expect(Object.isFrozen(sharedReferenceChecks)).toBe(true);
  });
});

describe('filingExamples', () => {
  it('every example points at real codes and agrees with its written result', () => {
    for (const e of filingExamples) {
      if (e.subdomain !== null) {
        expect(getSubdomain(e.subdomain)).toBeDefined();
        expect(e.result.startsWith(String(e.subdomain).padStart(3, '0'))).toBe(true);
      }
      if (e.function !== null) {
        expect(getFunction(e.function)).toBeDefined();
        expect(e.result.endsWith(`.${String(e.function)}`)).toBe(true);
      }
      expect(e.steps.length).toBeGreaterThan(0);
    }
  });

  it('carries the worked examples of the standard', () => {
    const results = Object.fromEntries(filingExamples.map((e) => [e.item, e.result]));
    expect(results['New Hire Binder']).toBe('220');
    expect(results['Emergency Binder']).toBe('580');
    expect(results['HR Policy Manual']).toBe('200.1');
    expect(results['Company Policy Manual']).toBe('090.1');
    expect(results["All the company's policies and SOPs, kept and approved as one unit"]).toBe(
      '000.1',
    );
  });

  it('uses no en or em dash', () => {
    for (const e of filingExamples) {
      expect(`${e.item} ${e.result} ${e.why}`).not.toMatch(/[\u2013\u2014]/);
    }
    for (const r of filingRules) {
      expect(`${r.question} ${r.rule}`).not.toMatch(/[\u2013\u2014]/);
    }
  });
});

describe('shared references', () => {
  it('a reference groups like items and is not unique to one item', () => {
    expect(SHARED_REFERENCE_RULE).toContain('It is not unique to one item');
    expect(SHARED_REFERENCE_RULE).toContain('title or by its unique ID');
  });

  it('titles are unique within a reference', () => {
    expect(UNIQUE_TITLE_RULE).toContain('unique within a reference');
  });

  it('the steward check has three findings', () => {
    expect(sharedReferenceChecks.map((c) => c.finding)).toEqual([
      'duplicate',
      'related',
      'independent',
    ]);
  });
});
