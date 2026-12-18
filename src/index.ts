// Public API barrel: re-exports only. No logic, no data, no functions.

// ----------------------------------------------------------------------------
// Types & Constants
// ----------------------------------------------------------------------------
export type {
  FilingExample,
  FilingRule,
  LifecycleState,
  LifecycleStateDefinition,
  LifecycleVersioningRule,
  PlaneConcern,
  PlaneName,
  ReviewCadence,
  ReviewCycleEffect,
  StewardshipRole,
  StewardshipRoleName,
  UBKDSPlane,
  SensitivityLabel,
  SensitivityTier,
  SharedReferenceCheck,
  UBKDSDomain,
  UBKDSFunction,
  UBKDSReference,
  UBKDSSubdomain,
} from './types/index.js';
export {
  DEFAULT_RID,
  MAX_SCOPE_DIMENSIONS,
  RID_CHARSET,
  RID_LENGTH,
  SCOPE_LOGIC,
  UBKDS_MODEL,
  UBKDS_VERSION,
  VALID_REVIEW_CADENCES,
} from './types/index.js';

// ----------------------------------------------------------------------------
// Taxonomy data + lookups
// ----------------------------------------------------------------------------
export {
  domains,
  getDomain,
  getSubdomain,
  getSubdomainsForDomain,
  subdomains,
} from './taxonomy/domains.js';
export { functions, getFunction } from './taxonomy/functions.js';
export {
  getSensitivityLabel,
  normalizeSensitivityLabel,
  SENSITIVITY_RULES,
  sensitivityLabels,
} from './taxonomy/sensitivity.js';
export {
  LIFECYCLE_RULES,
  lifecycleStates,
  lifecycleTransitions,
  lifecycleVersioning,
  RETIRED_VERSIONING,
  REVIEW_OUTCOMES,
} from './taxonomy/lifecycle.js';
export { stewardshipRoles, STEWARDSHIP_PRINCIPLE } from './taxonomy/stewardship.js';
export { planes, AUTHORITATIVE_SCOPE, KNOWLEDGE_ITEM_DEFINITION } from './taxonomy/model.js';
export {
  FILING_PRINCIPLE,
  filingExamples,
  filingRules,
  SHARED_REFERENCE_RULE,
  sharedReferenceChecks,
  UNIQUE_TITLE_RULE,
} from './taxonomy/filing.js';

// ----------------------------------------------------------------------------
// RID engine
// ----------------------------------------------------------------------------
export { generateRID } from './rid/generator.js';
export { parseReference } from './rid/parser.js';
export { composeReference } from './rid/composer.js';

// ----------------------------------------------------------------------------
// Validation
// ----------------------------------------------------------------------------
export {
  isValidDomain,
  isValidFunction,
  isValidReference,
  isValidSubdomain,
} from './validation/classification.js';
export { isValidScopeDimensions, isValidSensitivityLabel } from './validation/sensitivity.js';
export { isValidLifecycleTransition } from './validation/lifecycle.js';
export { isValidRID } from './validation/rid.js';
