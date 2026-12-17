import { describe, expect, it } from 'vitest';
import {
  domains,
  getDomain,
  getSubdomain,
  getSubdomainsForDomain,
  subdomains,
} from '../../src/taxonomy/domains.js';

describe('domains', () => {
  it('contains exactly 10 primary domains', () => {
    expect(domains).toHaveLength(10);
  });

  it('uses canonical decimal codes 0, 100, 200, ..., 900', () => {
    const codes = domains.map((d) => d.code);
    expect(codes).toEqual([0, 100, 200, 300, 400, 500, 600, 700, 800, 900]);
  });

  it('has unique codes', () => {
    const codes = new Set(domains.map((d) => d.code));
    expect(codes.size).toBe(domains.length);
  });

  it('every domain has a non-empty name and definition', () => {
    for (const d of domains) {
      expect(d.name.length).toBeGreaterThan(0);
      expect(d.definition.length).toBeGreaterThan(0);
    }
  });

  it('domain 500 is the canonical Operations domain (spot check)', () => {
    const d = getDomain(500);
    expect(d).toBeDefined();
    expect(d?.name).toBe('Operational Design, Execution and Service Architecture');
  });

  it('is frozen at runtime', () => {
    expect(Object.isFrozen(domains)).toBe(true);
  });
});

describe('subdomains', () => {
  it('contains exactly 100 sub-domains (10 per primary domain)', () => {
    expect(subdomains).toHaveLength(100);
  });

  it('has 10 sub-domains for every primary domain', () => {
    for (const domain of domains) {
      const subs = getSubdomainsForDomain(domain.code);
      expect(subs).toHaveLength(10);
    }
  });

  it('every sub-domain has a non-empty definition', () => {
    for (const s of subdomains) {
      expect(s.definition.length).toBeGreaterThan(0);
    }
  });

  it('every sub-domain has 5 illustrative example artifact types, plus a domain-wide one for x00', () => {
    for (const s of subdomains) {
      expect(s.examples).toHaveLength(s.code % 100 === 0 ? 6 : 5);
      for (const example of s.examples) {
        expect(example.length).toBeGreaterThan(0);
      }
    }
  });

  it('every sub-domain code is in range 0..999 and a multiple of 10', () => {
    for (const s of subdomains) {
      expect(s.code).toBeGreaterThanOrEqual(0);
      expect(s.code).toBeLessThanOrEqual(990);
      expect(s.code % 10).toBe(0);
    }
  });

  it("every sub-domain's domainCode matches its parent domain", () => {
    for (const s of subdomains) {
      // The parent is the hundreds-bucket: 520 → 500, 90 → 0, etc.
      const expectedParent = Math.floor(s.code / 100) * 100;
      expect(s.domainCode).toBe(expectedParent);
    }
  });

  it('every sub-domain references an existing primary domain', () => {
    const domainCodes = new Set(domains.map((d) => d.code));
    for (const s of subdomains) {
      expect(domainCodes.has(s.domainCode)).toBe(true);
    }
  });

  it('has unique sub-domain codes', () => {
    const codes = new Set(subdomains.map((s) => s.code));
    expect(codes.size).toBe(subdomains.length);
  });

  it('subdomain 520 is the canonical Process Design subdomain (spot check)', () => {
    const s = getSubdomain(520);
    expect(s).toBeDefined();
    expect(s?.name).toBe('Process Design, Workflow Standards and Execution Frameworks');
    expect(s?.domainCode).toBe(500);
  });

  it('is frozen at runtime', () => {
    expect(Object.isFrozen(subdomains)).toBe(true);
  });
});

describe('getDomain', () => {
  it('returns the domain for a valid code', () => {
    expect(getDomain(0)?.code).toBe(0);
    expect(getDomain(900)?.code).toBe(900);
  });

  it('returns undefined for an unknown code', () => {
    expect(getDomain(123)).toBeUndefined();
    expect(getDomain(-1)).toBeUndefined();
    expect(getDomain(1000)).toBeUndefined();
  });
});

describe('getSubdomain', () => {
  it('returns the sub-domain for a valid code', () => {
    expect(getSubdomain(0)?.code).toBe(0);
    expect(getSubdomain(990)?.code).toBe(990);
  });

  it('returns undefined for an unknown code', () => {
    expect(getSubdomain(5)).toBeUndefined();
    expect(getSubdomain(995)).toBeUndefined();
    expect(getSubdomain(1000)).toBeUndefined();
  });
});

describe('getSubdomainsForDomain', () => {
  it('returns all 10 sub-domains for a valid domain code', () => {
    const subs = getSubdomainsForDomain(500);
    expect(subs).toHaveLength(10);
    expect(subs.map((s) => s.code)).toEqual([500, 510, 520, 530, 540, 550, 560, 570, 580, 590]);
  });

  it('returns an empty array for an unknown domain code', () => {
    expect(getSubdomainsForDomain(123)).toHaveLength(0);
  });

  it("each x00 sub-domain is its domain's general home (v1.2)", () => {
    for (const domain of domains) {
      const home = subdomains.find((s) => s.code === domain.code);
      expect(home?.definition).toContain(
        `It is also the general home for the ${domain.name} domain: knowledge that spans several of its sub-domains with none leading`,
      );
    }
    expect(subdomains.filter((s) => s.definition.includes('general home'))).toHaveLength(10);
    expect(getSubdomain(0)?.definition).toContain(
      'knowledge that spans several domains with none leading',
    );
  });

  it('no definition uses an en or em dash (v1.2)', () => {
    for (const d of [...domains, ...subdomains]) {
      expect(d.definition).not.toMatch(/[\u2013\u2014]/);
    }
  });
});
