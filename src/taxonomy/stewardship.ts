import type { StewardshipRole } from '../types/index.js';

// Reference definitions of the stewardship roles. The package does not enforce
// them: role-based access control belongs to the app layer.
const _stewardshipRoles = [
  {
    role: 'Author',
    publishRights: true,
    editRights: true,
    description:
      'May transition an artifact from Revision state to Published. Holds full stewardship rights.',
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
    description: 'May read Published artifacts only. Holds no lifecycle rights.',
  },
] as const satisfies readonly StewardshipRole[];

export const stewardshipRoles: readonly StewardshipRole[] = Object.freeze(_stewardshipRoles);
