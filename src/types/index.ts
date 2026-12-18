// Layer 0: Foundation types and constants for the UBKDS standard.
// This module imports nothing from src/. All other modules depend on it.

// ----------------------------------------------------------------------------
// String-literal unions
// ----------------------------------------------------------------------------

export type SensitivityTier = 'external' | 'internal' | 'controlled';

export type LifecycleState =
  | 'draft'
  | 'revision-minor'
  | 'revision-major'
  | 'published'
  | 'retired';

// The standard's default review intervals, in months. Defaults, not a limit:
// an organization may add its own intervals.
export type ReviewCadence = 6 | 12 | 24 | 36;

export type PlaneName = 'Domain' | 'Sensitivity' | 'Lifecycle';

export type PlaneConcern = 'meaning' | 'access' | 'change';

export type StewardshipRoleName = 'System Steward' | 'Author' | 'Contributor' | 'View Audience';

export type ReviewCycleEffect = 'starts' | 'unchanged' | 'resets';

// ----------------------------------------------------------------------------
// Classification layer interfaces
// ----------------------------------------------------------------------------

export interface UBKDSDomain {
  readonly code: number;
  readonly name: string;
  readonly definition: string;
}

export interface UBKDSSubdomain {
  readonly code: number;
  readonly domainCode: number;
  readonly name: string;
  readonly definition: string;
  // Representative document/artifact types that typically reside in this
  // sub-domain. Illustrative anchors for classifiers, not exhaustive.
  readonly examples: readonly string[];
}

export interface UBKDSFunction {
  readonly code: number;
  readonly name: string;
  readonly definition: string;
}

// ----------------------------------------------------------------------------
// Sensitivity layer interface
// ----------------------------------------------------------------------------

export interface SensitivityLabel {
  readonly tier: SensitivityTier;
  readonly label: string;
  readonly description: string;
  readonly requiresScope: boolean;
}

// ----------------------------------------------------------------------------
// Lifecycle layer interface
// ----------------------------------------------------------------------------

export interface LifecycleStateDefinition {
  readonly state: LifecycleState;
  // Display label as written in the standard (e.g. 'Revision - Minor').
  readonly label: string;
  readonly mutable: boolean;
  readonly authoritative: boolean;
  readonly description: string;
}

// What publishing from a state does to the version and the review cycle.
export interface LifecycleVersioningRule {
  readonly from: LifecycleState;
  readonly to: 'published';
  readonly versionResult: string;
  readonly reviewCycle: ReviewCycleEffect;
}

// Reference definitions only. Access control is the app layer's job.
export interface StewardshipRole {
  readonly role: StewardshipRoleName;
  readonly publishRights: boolean;
  readonly editRights: boolean;
  readonly description: string;
}

// ----------------------------------------------------------------------------
// The model: three independent planes
// ----------------------------------------------------------------------------

export interface UBKDSPlane {
  readonly order: 1 | 2 | 3;
  readonly name: PlaneName;
  // What the plane governs: Domain anchors meaning, Sensitivity controls access,
  // Lifecycle manages change.
  readonly governs: PlaneConcern;
  readonly question: string;
  readonly covers: readonly string[];
  readonly description: string;
}

// ----------------------------------------------------------------------------
// Filing rules: how to choose one reference for an item
// ----------------------------------------------------------------------------

export interface FilingRule {
  readonly step: 1 | 2 | 3 | 4 | 5;
  // The plain-language question a knowledge manager asks.
  readonly question: string;
  // How to answer it.
  readonly rule: string;
}

export interface FilingExample {
  readonly item: string;
  // The sub-domain the rules give, or null when the example settles only the
  // function or ends in a split.
  readonly subdomain: number | null;
  // The function the rules give, or null when the example settles only the
  // sub-domain or ends in a split.
  readonly function: number | null;
  // The result as written in the standard, such as '220', '200.1', '.5' or a split.
  readonly result: string;
  readonly why: string;
  // The filing rules (by step) the example shows.
  readonly steps: readonly FilingRule['step'][];
}

export interface SharedReferenceCheck {
  readonly finding: 'duplicate' | 'related' | 'independent';
  readonly action: string;
}

// ----------------------------------------------------------------------------
// Reference shape (parsed UBKDS reference string)
// ----------------------------------------------------------------------------

export interface UBKDSReference {
  readonly subdomain: number;
  readonly function: number;
  readonly rid: string;
}

// ----------------------------------------------------------------------------
// Constants
// ----------------------------------------------------------------------------

export const UBKDS_VERSION = '1.2' as const;

export const DEFAULT_RID = '0000' as const;

export const RID_CHARSET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789' as const;

export const RID_LENGTH = 4 as const;

export const MAX_SCOPE_DIMENSIONS = 3 as const;

// The default review intervals in months. Defaults, not a limit: an
// organization may add its own intervals.
export const VALID_REVIEW_CADENCES = [6, 12, 24, 36] as const;

// The UBKDS model statement.
export const UBKDS_MODEL =
  'Meaning should be stable. Access should be intentional. Change should be visible.' as const;

// How the values of a Scoped label's scope dimensions combine.
export const SCOPE_LOGIC = Object.freeze({
  withinDimension: 'OR',
  acrossDimensions: 'AND',
} as const);
