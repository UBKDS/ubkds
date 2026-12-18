import type {
  LifecycleVersioningRule,
  LifecycleState,
  LifecycleStateDefinition,
} from '../types/index.js';

const _lifecycleStates = [
  {
    state: 'draft',
    label: 'Draft',
    mutable: true,
    authoritative: false,
    description:
      'Editable by Authors and Contributors. Not authoritative: no published version exists yet.',
  },
  {
    state: 'revision-minor',
    label: 'Revision - Minor',
    mutable: true,
    authoritative: false,
    description:
      'Non-substantive update in progress. Editable by Authors and Contributors. Previous Published version remains authoritative.',
  },
  {
    state: 'revision-major',
    label: 'Revision - Major',
    mutable: true,
    authoritative: false,
    description:
      'Substantive update or scheduled revision in progress. Editable by Authors and Contributors. Previous Published version remains authoritative.',
  },
  {
    state: 'published',
    label: 'Published',
    mutable: false,
    authoritative: true,
    description:
      'Immutable by default; System Stewards retain override. Authoritative version distributed to its sensitivity audience.',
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

// What each publish does to the version and the review cycle.
const _lifecycleVersioning = [
  { from: 'draft', to: 'published', versionResult: 'v1.0', reviewCycle: 'starts' },
  {
    from: 'revision-minor',
    to: 'published',
    versionResult: 'v1.x → v1.(x+1)',
    reviewCycle: 'unchanged',
  },
  { from: 'revision-major', to: 'published', versionResult: 'v1.x → v2.0', reviewCycle: 'resets' },
] as const satisfies readonly LifecycleVersioningRule[];

export const lifecycleVersioning: readonly LifecycleVersioningRule[] =
  Object.freeze(_lifecycleVersioning);

// Core rules of the lifecycle plane.
export const LIFECYCLE_RULES = Object.freeze([
  'Edit rights are never permanent.',
  'Published knowledge is immutable by default.',
  'All edits require explicit action.',
  'System Stewards always retain override rights.',
  "Moving through the lifecycle never changes an item's classification or sensitivity.",
] as const);

// A review surfaces an artifact for deliberate evaluation. It does not change the
// lifecycle state by itself. These are the outcomes a review may end in.
export const REVIEW_OUTCOMES = Object.freeze([
  'Renew at current version',
  'Transition to Revision - Minor',
  'Transition to Revision - Major',
  'Retire',
] as const);
