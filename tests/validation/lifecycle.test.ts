import { describe, expect, it } from 'vitest';
import { isValidLifecycleTransition } from '../../src/validation/lifecycle.js';
import type { LifecycleState } from '../../src/types/index.js';

const ALL_STATES: readonly LifecycleState[] = [
  'draft',
  'revision-minor',
  'revision-major',
  'published',
  'retired',
];

describe('isValidLifecycleTransition: valid transitions', () => {
  it.each([
    ['draft', 'published'],
    ['revision-minor', 'published'],
    ['revision-major', 'published'],
    ['published', 'revision-minor'],
    ['published', 'revision-major'],
    ['draft', 'retired'],
    ['revision-minor', 'retired'],
    ['revision-major', 'retired'],
    ['published', 'retired'],
    ['retired', 'draft'],
  ] as const)('accepts %s → %s', (from, to) => {
    expect(isValidLifecycleTransition(from, to)).toBe(true);
  });
});

describe('isValidLifecycleTransition: invalid transitions', () => {
  it.each([
    ['published', 'draft'],
    ['revision-minor', 'draft'],
    ['revision-major', 'draft'],
    ['draft', 'revision-minor'],
    ['draft', 'revision-major'],
    ['revision-minor', 'revision-major'],
    ['revision-major', 'revision-minor'],
    ['retired', 'published'],
    ['retired', 'revision-minor'],
    ['retired', 'revision-major'],
  ] as const)('rejects %s → %s', (from, to) => {
    expect(isValidLifecycleTransition(from, to)).toBe(false);
  });

  it('rejects every same-state transition (X → X)', () => {
    for (const state of ALL_STATES) {
      expect(isValidLifecycleTransition(state, state)).toBe(false);
    }
  });
});

describe('isValidLifecycleTransition: input validation', () => {
  it.each([
    ['unknown from-state', 'archived', 'published'],
    ['unknown to-state', 'draft', 'archived'],
    ['both unknown', 'foo', 'bar'],
  ] as const)('rejects %s', (_label, from, to) => {
    expect(isValidLifecycleTransition(from, to)).toBe(false);
  });

  it.each([null, undefined, 42, true, [], {}])('rejects non-string from: %s', (value) => {
    expect(isValidLifecycleTransition(value, 'published')).toBe(false);
  });

  it.each([null, undefined, 42, true, [], {}])('rejects non-string to: %s', (value) => {
    expect(isValidLifecycleTransition('draft', value)).toBe(false);
  });
});
