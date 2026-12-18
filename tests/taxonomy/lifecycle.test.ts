import { describe, expect, it } from 'vitest';
import { lifecycleStates, lifecycleTransitions } from '../../src/taxonomy/lifecycle.js';
import type { LifecycleState } from '../../src/types/index.js';

describe('lifecycleStates', () => {
  it('contains exactly 5 states', () => {
    expect(lifecycleStates).toHaveLength(5);
  });

  it('covers draft, revision-minor, revision-major, published, retired', () => {
    const states = lifecycleStates.map((s) => s.state).sort();
    expect(states).toEqual(['draft', 'published', 'retired', 'revision-major', 'revision-minor']);
  });

  it('retired is locked and not authoritative, kept rather than deleted', () => {
    const retired = lifecycleStates.find((s) => s.state === 'retired');
    expect(retired?.mutable).toBe(false);
    expect(retired?.authoritative).toBe(false);
    expect(retired?.description).toContain('kept, not deleted');
    expect(retired?.description).toContain('next major version');
  });

  it('published is the only authoritative + immutable state', () => {
    const authoritative = lifecycleStates.filter((s) => s.authoritative);
    expect(authoritative).toHaveLength(1);
    expect(authoritative[0]?.state).toBe('published');
    expect(authoritative[0]?.mutable).toBe(false);
  });

  it('draft and both revision states are mutable and non-authoritative', () => {
    for (const state of ['draft', 'revision-minor', 'revision-major'] as const) {
      const def = lifecycleStates.find((s) => s.state === state);
      expect(def?.mutable).toBe(true);
      expect(def?.authoritative).toBe(false);
    }
  });

  it('draft is where every item starts in an authoritative library', () => {
    expect(lifecycleStates.find((s) => s.state === 'draft')?.description).toContain(
      'starts in Draft when it is created in, or moved into, an authoritative library',
    );
  });

  it('every state has a non-empty description', () => {
    for (const s of lifecycleStates) {
      expect(s.description.length).toBeGreaterThan(0);
    }
  });

  it('is frozen at runtime', () => {
    expect(Object.isFrozen(lifecycleStates)).toBe(true);
  });
});

describe('lifecycleTransitions', () => {
  it('draft transitions to published or retired', () => {
    expect(lifecycleTransitions.draft).toEqual(['published', 'retired']);
  });

  it('revision-minor transitions to published or retired', () => {
    expect(lifecycleTransitions['revision-minor']).toEqual(['published', 'retired']);
  });

  it('revision-major transitions to published or retired', () => {
    expect(lifecycleTransitions['revision-major']).toEqual(['published', 'retired']);
  });

  it('published transitions to revision-minor, revision-major or retired (and nothing else)', () => {
    const next = [...lifecycleTransitions.published].sort();
    expect(next).toEqual(['retired', 'revision-major', 'revision-minor']);
  });

  it('retired transitions only back to draft (a restore)', () => {
    expect(lifecycleTransitions.retired).toEqual(['draft']);
  });

  it('no state transitions to itself', () => {
    for (const [from, targets] of Object.entries(lifecycleTransitions)) {
      expect(targets).not.toContain(from as LifecycleState);
    }
  });

  it('only retired transitions back to draft (a restore)', () => {
    for (const [from, targets] of Object.entries(lifecycleTransitions)) {
      if (from !== 'retired') expect(targets).not.toContain('draft');
    }
  });

  it('is frozen at runtime', () => {
    expect(Object.isFrozen(lifecycleTransitions)).toBe(true);
  });
});

describe('lifecycle labels, versioning, rules and review outcomes', () => {
  it('labels every state as the standard writes it', async () => {
    const { lifecycleStates: s } = await import('../../src/taxonomy/lifecycle.js');
    expect(s.map((x) => x.label)).toEqual([
      'Draft',
      'Revision - Minor',
      'Revision - Major',
      'Published',
      'Retired',
    ]);
  });

  it('versioning: draft starts the cycle, minor leaves it, major resets it', async () => {
    const { lifecycleVersioning: v } = await import('../../src/taxonomy/lifecycle.js');
    expect(v.map((x) => [x.from, x.reviewCycle])).toEqual([
      ['draft', 'starts'],
      ['revision-minor', 'unchanged'],
      ['revision-major', 'resets'],
    ]);
    expect(new Set(v.map((x) => x.to))).toEqual(new Set(['published']));
    expect(Object.isFrozen(v)).toBe(true);
  });

  it('has the five lifecycle rules', async () => {
    const { LIFECYCLE_RULES } = await import('../../src/taxonomy/lifecycle.js');
    expect(LIFECYCLE_RULES).toHaveLength(5);
    expect(LIFECYCLE_RULES).toContain('Published knowledge is immutable by default.');
    expect(Object.isFrozen(LIFECYCLE_RULES)).toBe(true);
  });

  it('has the four review outcomes', async () => {
    const { REVIEW_OUTCOMES } = await import('../../src/taxonomy/lifecycle.js');
    expect(REVIEW_OUTCOMES).toEqual([
      'Renew at current version',
      'Transition to Revision - Minor',
      'Transition to Revision - Major',
      'Retire',
    ]);
  });
});
