import { createAccessControl } from "better-auth/plugins/access";

import {
  defaultStatements,
  adminAc,
} from "better-auth/plugins/admin/access";

export const statement = {
  ...defaultStatements,

  project: ["read", "create", "update", "delete"],
  partner: ["read", "create", "update", "delete"],
  contact: ["read", "update", "delete"],
};

export const ac = createAccessControl(statement);

// Admin: all administrative and business permissions
export const admin = ac.newRole({
  ...adminAc.statements,

  project: ["read", "create", "update", "delete"],
  partner: ["read", "create", "update", "delete"],
  contact: ["read", "update", "delete"],
});

// Developer: work with projects, but not user accounts or contacts
export const developer = ac.newRole({
  project: ["read", "create", "update"],
  partner: ["read"],
});

// Viewer: read-only access
export const viewer = ac.newRole({
  project: ["read"],
  partner: ["read"],
});