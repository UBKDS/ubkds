// Public API barrel — re-exports only. No logic, no data, no functions.

// ----------------------------------------------------------------------------
// Types & Constants
// ----------------------------------------------------------------------------
export type {
  LifecycleState,
  LifecycleStateDefinition,
  ReviewCadence,
  SensitivityLabel,
  SensitivityTier,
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
export { getSensitivityLabel, sensitivityLabels } from './taxonomy/sensitivity.js';
export { lifecycleStates, lifecycleTransitions } from './taxonomy/lifecycle.js';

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
