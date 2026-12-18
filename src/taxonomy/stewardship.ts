import type { StewardshipRole } from '../types/index.js';

// Stewardship is the shared responsibility for keeping knowledge accurate and
// current. Every role below is a steward, each with different rights. These are
// reference definitions: the package does not enforce them, role-based access
// control belongs to the app layer.
export const STEWARDSHIP_PRINCIPLE =
  'Stewardship is the shared responsibility for keeping knowledge accurate and current. Everyone who works with a knowledge item is one of its stewards, and each steward role carries different rights.' as const;

const _stewardshipRoles = [
  {
    role: 'System Steward',
    publishRights: true,
    editRights: true,
    description:
      'Holds override rights over every lifecycle state, so knowledge always stays under control. May move, publish, send back or retire any artifact in their scope, and runs the check when a new item lands on a reference that already holds items. Usually a knowledge manager, a department or executive lead, or a system administrator.',
  },
  {
    role: 'Author',
    publishRights: true,
    editRights: true,
    description:
      "The artifact's owner: the person accountable for it. Only an Author may transition an artifact from a Revision state to Published, apart from a System Steward's override.",
  },
  {
    role: 'Contributor',
    publishRights: false,
    editRights: true,
    description: 'May edit within an open lifecycle state (Draft or Revision). Cannot publish.',
  },
  {
    role: 'View Audience',
    publishRights: false,
    editRights: false,
    description:
      'May read Published artifacts only. Holds no lifecycle rights, but flags knowledge that is out of date, wrong or missing so it can be reviewed.',
  },
] as const satisfies readonly StewardshipRole[];

export const stewardshipRoles: readonly StewardshipRole[] = Object.freeze(_stewardshipRoles);
