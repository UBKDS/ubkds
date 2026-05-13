// Layer 0: Foundation types and constants for the UBKDS standard.
// This module imports nothing from src/. All other modules depend on it.

// ----------------------------------------------------------------------------
// String-literal unions
// ----------------------------------------------------------------------------

export type SensitivityTier = 'external' | 'internal' | 'controlled';

export type LifecycleState = 'draft' | 'revision-minor' | 'revision-major' | 'published';

export type ReviewCadence = 6 | 12 | 24;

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
  readonly mutable: boolean;
  readonly authoritative: boolean;
  readonly description: string;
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

export const UBKDS_VERSION = '1.1' as const;

export const DEFAULT_RID = '0000' as const;

export const RID_CHARSET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789' as const;

export const RID_LENGTH = 4 as const;

export const MAX_SCOPE_DIMENSIONS = 3 as const;

export const VALID_REVIEW_CADENCES = [6, 12, 24] as const;
