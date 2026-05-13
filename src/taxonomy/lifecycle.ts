import type { LifecycleState, LifecycleStateDefinition } from '../types/index.js';

const _lifecycleStates = [
  {
    state: 'draft',
    mutable: true,
    authoritative: false,
    description:
      'Editable by Authors and Contributors. Not authoritative — no published version exists yet.',
  },
  {
    state: 'revision-minor',
    mutable: true,
    authoritative: false,
    description:
      'Non-substantive update in progress. Editable by Authors and Contributors. Previous Published version remains authoritative.',
  },
  {
    state: 'revision-major',
    mutable: true,
    authoritative: false,
    description:
      'Substantive update or scheduled revision in progress. Editable by Authors and Contributors. Previous Published version remains authoritative.',
  },
  {
    state: 'published',
    mutable: false,
    authoritative: true,
    description:
      'Immutable by default; system stewards retain override. Authoritative version distributed to its sensitivity audience.',
  },
] as const satisfies readonly LifecycleStateDefinition[];

export const lifecycleStates: readonly LifecycleStateDefinition[] = Object.freeze(_lifecycleStates);

// Valid transitions only. Any transition not present in this map (including
// any state to itself) is invalid.
const _transitions = {
  draft: ['published'],
  'revision-minor': ['published'],
  'revision-major': ['published'],
  published: ['revision-minor', 'revision-major'],
} as const satisfies Record<LifecycleState, readonly LifecycleState[]>;

export const lifecycleTransitions: Readonly<Record<LifecycleState, readonly LifecycleState[]>> =
  Object.freeze(_transitions);
