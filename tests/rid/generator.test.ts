import { describe, expect, it } from 'vitest';
import { generateRID } from '../../src/rid/generator.js';
import { DEFAULT_RID, RID_CHARSET, RID_LENGTH } from '../../src/types/index.js';

const RID_PATTERN = new RegExp(`^[${RID_CHARSET}]{${String(RID_LENGTH)}}$`);

describe('generateRID', () => {
  it('produces a 4-character uppercase alphanumeric string', () => {
    for (let i = 0; i < 500; i++) {
      const rid = generateRID();
      expect(rid).toHaveLength(RID_LENGTH);
      expect(RID_PATTERN.test(rid)).toBe(true);
    }
  });

  it('uses only A-Z and 0-9 (no lowercase, no symbols)', () => {
    for (let i = 0; i < 200; i++) {
      const rid = generateRID();
      for (const ch of rid) {
        expect(RID_CHARSET).toContain(ch);
      }
    }
  });

  it('avoids RIDs in the exclusion set', () => {
    // Build an exclusion set that covers the entire space minus one RID,
    // then verify the generator returns the only available value.
    const survivor = 'ZZZZ';
    const exclusion = new Set<string>();
    const charset = RID_CHARSET;
    for (const a of charset) {
      for (const b of charset) {
        for (const c of charset) {
          for (const d of charset) {
            const rid = a + b + c + d;
            if (rid !== survivor) exclusion.add(rid);
          }
        }
      }
    }
    expect(generateRID(exclusion)).toBe(survivor);
  });

  it('returns distinct values across many calls (probabilistic)', () => {
    const seen = new Set<string>();
    for (let i = 0; i < 1000; i++) seen.add(generateRID());
    // With 36^4 space and 1000 draws, collisions should be rare.
    expect(seen.size).toBeGreaterThan(990);
  });

  it('throws when the exclusion set covers the full RID space', () => {
    const fakeFullSet = {
      size: RID_CHARSET.length ** RID_LENGTH,
      has: () => true,
    } as unknown as ReadonlySet<string>;
    expect(() => generateRID(fakeFullSet)).toThrow(/exhausted/);
  });

  it('accepts an empty exclusion set', () => {
    expect(() => generateRID(new Set())).not.toThrow();
  });

  it('never returns the reserved default RID across many calls', () => {
    for (let i = 0; i < 2000; i++) {
      expect(generateRID()).not.toBe(DEFAULT_RID);
    }
  });

  it('throws when every generatable RID is excluded (DEFAULT_RID is the only "free" value)', () => {
    // Build an exclusion set of every RID except DEFAULT_RID. The generator
    // must NOT fall back to DEFAULT_RID and must throw exhaustion instead.
    const exclusion = new Set<string>();
    for (const a of RID_CHARSET) {
      for (const b of RID_CHARSET) {
        for (const c of RID_CHARSET) {
          for (const d of RID_CHARSET) {
            const rid = a + b + c + d;
            if (rid !== DEFAULT_RID) exclusion.add(rid);
          }
        }
      }
    }
    expect(() => generateRID(exclusion)).toThrow(/exhausted/);
  });
});
