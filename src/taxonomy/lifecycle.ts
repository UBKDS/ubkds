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
      'Every knowledge item starts in Draft when it is created in, or moved into, an authoritative library, even if it was finished elsewhere. Editable by Authors and Contributors. Not authoritative: no published version exists yet.',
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
  {
    state: 'retired',
    label: 'Retired',
    mutable: false,
    authoritative: false,
    description:
      "Taken out of use on purpose: not authoritative and locked, but kept, not deleted, so the organization has a record of what it once relied on. Keeps its last version, its UBKDS reference and its sensitivity label; its review cycle stops. Only a System Steward may restore it: it returns to Draft and, when published again, takes the next major version. Deletion is not a lifecycle step; it follows the organization's records retention rules.",
  },
] as const satisfies readonly LifecycleStateDefinition[];

export const lifecycleStates: readonly LifecycleStateDefinition[] = Object.freeze(_lifecycleStates);

// Valid transitions only. Any transition not present in this map (including
// any state to itself) is invalid. Who may make them is the app's job: an
// Author may retire a Draft or Published artifact, a System Steward may retire
// from any state, and only a System Steward may restore a Retired artifact
// (back to Draft).
const _transitions = {
  draft: ['published', 'retired'],
  'revision-minor': ['published', 'retired'],
  'revision-major': ['published', 'retired'],
  published: ['revision-minor', 'revision-major', 'retired'],
  retired: ['draft'],
} as const satisfies Record<LifecycleState, readonly LifecycleState[]>;

export const lifecycleTransitions: Readonly<Record<LifecycleState, readonly LifecycleState[]>> =
  Object.freeze(_transitions);

// What each publish does to the version and the review cycle. Retiring leaves
// the version unchanged and stops the review cycle; a restored artifact that is
// published again takes the next major version (RETIRED_VERSIONING).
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

// What retiring and restoring do to the version and the review cycle.
export const RETIRED_VERSIONING =
  'Retiring leaves the version unchanged and stops the review cycle. A restored artifact returns to Draft and, when published again, takes the next major version.' as const;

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
